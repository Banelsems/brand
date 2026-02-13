import { HttpContext } from '@adonisjs/core/http'
import SupplierQuestionnaire from '#models/supplier_questionnaire'
import { storeQuestionnaireValidator, customMessages } from '#validators/store_questionnaire_validator'
import { errors, SimpleMessagesProvider } from '@vinejs/vine'
import { DateTime } from 'luxon'
import MailService from '#services/mail_service'

export default class QuestionnairesController {
  async index({ request, response }: HttpContext) {
    try {
      const {
        page = 1,
        limit = 20,
        sortBy = 'created_at',
        sortOrder = 'desc',
        search = '',
        mainProductCategory = '',
        specificNiche = '',
        criticalSelectionCriteria = '',
        preferredSearchMethod = '',
        mostImportantSupplierCriteria = '',
        startDate = '',
        endDate = '',
        minScore = '',
        maxScore = '',
      } = request.qs()

      let query = SupplierQuestionnaire.query()

      if (search) {
        query = query.where((builder) => {
          builder
            .where('email', 'like', `%${search}%`)
            .orWhere('notes', 'like', `%${search}%`)
            .orWhere('main_product_category', 'like', `%${search}%`)
            .orWhere('specific_niche', 'like', `%${search}%`)
        })
      }

      if (mainProductCategory) query = query.where('main_product_category', mainProductCategory)
      if (specificNiche) query = query.where('specific_niche', specificNiche)
      if (criticalSelectionCriteria) query = query.where('critical_selection_criteria', criticalSelectionCriteria)
      if (preferredSearchMethod) query = query.where('preferred_search_method', preferredSearchMethod)
      if (mostImportantSupplierCriteria) query = query.where('most_important_supplier_criteria', mostImportantSupplierCriteria)

      if (startDate) {
        const start = DateTime.fromISO(startDate).startOf('day')
        if (start.isValid) query = query.where('created_at', '>=', start.toSQL()!)
      }
      if (endDate) {
        const end = DateTime.fromISO(endDate).endOf('day')
        if (end.isValid) query = query.where('created_at', '<=', end.toSQL()!)
      }

      if (minScore) {
        query = query.whereRaw(`(
          (CASE WHEN high_margin_potential = 1 THEN 1 ELSE 0 END) +
          (CASE WHEN manageable_shipping_costs = 1 THEN 1 ELSE 0 END) +
          (CASE WHEN follows_current_trend = 1 THEN 1 ELSE 0 END) +
          (CASE WHEN acceptable_competition = 1 THEN 1 ELSE 0 END)
        ) >= ?`, [Number(minScore)])
      }
      if (maxScore) {
        query = query.whereRaw(`(
          (CASE WHEN high_margin_potential = 1 THEN 1 ELSE 0 END) +
          (CASE WHEN manageable_shipping_costs = 1 THEN 1 ELSE 0 END) +
          (CASE WHEN follows_current_trend = 1 THEN 1 ELSE 0 END) +
          (CASE WHEN acceptable_competition = 1 THEN 1 ELSE 0 END)
        ) <= ?`, [Number(maxScore)])
      }

      const allowedSortFields = ['created_at', 'main_product_category', 'specific_niche', 'id']
      const safeSort = allowedSortFields.includes(sortBy) ? sortBy : 'created_at'
      const safeOrder = sortOrder === 'asc' ? 'asc' : 'desc'

      const results = await query.orderBy(safeSort, safeOrder as 'asc' | 'desc').paginate(Number(page), Number(limit))

      return response.json({
        status: 'success',
        data: results.all(),
        meta: {
          total: results.total,
          perPage: results.perPage,
          currentPage: results.currentPage,
          lastPage: results.lastPage,
        },
      })
    } catch (error) {
      return response.status(500).json({
        status: 'error',
        message: 'Erreur lors de la récupération des questionnaires',
      })
    }
  }

  async show({ params, response }: HttpContext) {
    try {
      const questionnaire = await SupplierQuestionnaire.findOrFail(params.id)
      return response.json({ status: 'success', data: questionnaire })
    } catch {
      return response.status(404).json({ status: 'error', message: 'Questionnaire non trouvé' })
    }
  }

  async exportCsv({ request, response }: HttpContext) {
    try {
      const filters = request.qs()
      let query = SupplierQuestionnaire.query()

      if (filters.mainProductCategory) query = query.where('main_product_category', filters.mainProductCategory)
      if (filters.specificNiche) query = query.where('specific_niche', filters.specificNiche)
      if (filters.startDate) {
        const start = DateTime.fromISO(filters.startDate).startOf('day')
        if (start.isValid) query = query.where('created_at', '>=', start.toSQL()!)
      }
      if (filters.endDate) {
        const end = DateTime.fromISO(filters.endDate).endOf('day')
        if (end.isValid) query = query.where('created_at', '<=', end.toSQL()!)
      }

      const questionnaires = await query.orderBy('created_at', 'desc').exec()

      const headers = [
        'ID', 'Date', 'Catégorie', 'Niche', 'Critère Sélection',
        'Marge Élevée', 'Frais Port Gérables', 'Tendance Actuelle', 'Concurrence Acceptable',
        'Score', 'Plateformes', 'Méthode Recherche', 'Critère Fournisseur', 'Email', 'Notes'
      ]

      const rows = questionnaires.map((q) => {
        const score = [q.highMarginPotential, q.manageableShippingCosts, q.followsCurrentTrend, q.acceptableCompetition]
          .filter(Boolean).length
        return [
          q.id,
          q.createdAt.toFormat('dd/MM/yyyy HH:mm'),
          q.mainProductCategory,
          q.specificNiche,
          q.criticalSelectionCriteria,
          q.highMarginPotential ? 'Oui' : 'Non',
          q.manageableShippingCosts ? 'Oui' : 'Non',
          q.followsCurrentTrend ? 'Oui' : 'Non',
          q.acceptableCompetition ? 'Oui' : 'Non',
          `${score}/4`,
          (q.sourcingPlatforms || []).join('; '),
          q.preferredSearchMethod,
          q.mostImportantSupplierCriteria,
          q.email || '',
          (q.notes || '').replace(/"/g, '""'),
        ].map((v) => `"${v}"`).join(',')
      })

      const csv = [headers.map((h) => `"${h}"`).join(','), ...rows].join('\n')

      response.header('Content-Type', 'text/csv; charset=utf-8')
      response.header('Content-Disposition', 'attachment; filename="questionnaires_export.csv"')
      return response.send('\uFEFF' + csv)
    } catch {
      return response.status(500).json({ status: 'error', message: 'Erreur lors de l\'export' })
    }
  }

  async store({ request, response }: HttpContext) {
    try {
      const data = await storeQuestionnaireValidator.validate(request.all(), {
        messagesProvider: new SimpleMessagesProvider(customMessages),
      })

      const questionnaire = await SupplierQuestionnaire.create(data)

      this.sendNotifications(questionnaire)

      return response.status(201).json({
        status: 'success',
        message: 'Questionnaire créé avec succès',
        data: questionnaire,
      })
    } catch (error) {
      if (error instanceof errors.E_VALIDATION_ERROR) {
        return response.status(422).json({
          status: 'error',
          message: 'Erreur de validation',
          errors: error.messages,
        })
      }

      return response.status(500).json({
        status: 'error',
        message: 'Une erreur est survenue lors de la création du questionnaire',
      })
    }
  }

  private sendNotifications(questionnaire: SupplierQuestionnaire): void {
    Promise.allSettled([
      questionnaire.email ? MailService.sendThankYouEmail(questionnaire) : Promise.resolve(),
      MailService.sendAdminNotification(questionnaire),
    ]).catch((err) => {
      console.error('Erreur lors de l\'envoi des emails:', err)
    })
  }
}
