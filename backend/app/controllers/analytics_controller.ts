import { HttpContext } from '@adonisjs/core/http'
import SupplierQuestionnaire from '#models/supplier_questionnaire'
import SavedAnalysis from '#models/saved_analysis'
import { DateTime } from 'luxon'
import { randomBytes } from 'node:crypto'

/**
 * Contrôleur pour l'analyse des données des questionnaires
 */
export default class AnalyticsController {
  /**
   * Récupère les statistiques globales des questionnaires
   */
  async getStats({ request, response }: HttpContext) {
    try {
      const filters = request.qs()
      const questionnaires = await this.getFilteredQuery(filters)

      // Calculer les statistiques
      const stats = {
        total: questionnaires.length,
        byCategory: this.countByField(questionnaires, 'mainProductCategory'),
        byNiche: this.countByField(questionnaires, 'specificNiche'),
        byCriteria: this.countByField(questionnaires, 'criticalSelectionCriteria'),
        potentialProducts: this.countPotentialProducts(questionnaires),
        sourcingPlatforms: this.countSourcePlatforms(questionnaires),
        searchMethods: this.countByField(questionnaires, 'preferredSearchMethod'),
        supplierCriteria: this.countByField(questionnaires, 'mostImportantSupplierCriteria'),
        trendsOverTime: this.getTrendsOverTime(questionnaires),
        correlations: this.getCorrelations(questionnaires),
        distributions: this.getDistributions(questionnaires)
      }

      return response.json({
        status: 'success',
        data: stats
      })
    } catch (error) {
      return response.status(500).json({
        status: 'error',
        message: 'Une erreur est survenue lors de la récupération des statistiques',
        error: error.message
      })
    }
  }

  /**
   * Helper pour construire la requête filtrée
   */
  private async getFilteredQuery(filters: any) {
    const { 
      startDate, 
      endDate, 
      mainProductCategory, 
      specificNiche,
      criticalSelectionCriteria,
      hasPotential 
    } = filters

    let query = SupplierQuestionnaire.query()

    if (startDate) {
      const start = DateTime.fromISO(startDate).startOf('day')
      if (start.isValid) query = query.where('created_at', '>=', start.toSQL()!)
    }

    if (endDate) {
      const end = DateTime.fromISO(endDate).endOf('day')
      if (end.isValid) query = query.where('created_at', '<=', end.toSQL()!)
    }

    if (mainProductCategory) query = query.where('main_product_category', mainProductCategory)
    if (specificNiche) query = query.where('specific_niche', specificNiche)
    if (criticalSelectionCriteria) query = query.where('critical_selection_criteria', criticalSelectionCriteria)

    if (hasPotential === 'true') {
      query = query.whereRaw(`(
        (CASE WHEN high_margin_potential = 1 THEN 1 ELSE 0 END) +
        (CASE WHEN manageable_shipping_costs = 1 THEN 1 ELSE 0 END) +
        (CASE WHEN follows_current_trend = 1 THEN 1 ELSE 0 END) +
        (CASE WHEN acceptable_competition = 1 THEN 1 ELSE 0 END)
      ) >= 3`)
    }

    return await query.exec()
  }

  /**
   * Sauvegarde une configuration d'analyse
   */
  async saveAnalysis({ request, response }: HttpContext) {
    try {
      const { name, description, config } = request.all()
      
      const analysis = await SavedAnalysis.create({
        name,
        description,
        config,
        shareId: randomBytes(8).toString('hex')
      })

      return response.status(201).json({
        status: 'success',
        data: analysis
      })
    } catch (error) {
      return response.status(500).json({
        status: 'error',
        message: 'Erreur lors de la sauvegarde de l\'analyse',
        error: error.message
      })
    }
  }

  /**
   * Récupère une analyse sauvegardée via son shareId
   */
  async getSavedAnalysis({ params, response }: HttpContext) {
    try {
      const analysis = await SavedAnalysis.findByOrFail('shareId', params.shareId)
      return response.json({
        status: 'success',
        data: analysis
      })
    } catch (error) {
      return response.status(404).json({
        status: 'error',
        message: 'Analyse non trouvée'
      })
    }
  }

  /**
   * Récupère la liste des analyses sauvegardées
   */
  async listSavedAnalyses({ response }: HttpContext) {
    try {
      const analyses = await SavedAnalysis.query().orderBy('created_at', 'desc').exec()
      return response.json({
        status: 'success',
        data: analyses
      })
    } catch (error) {
      return response.status(500).json({
        status: 'error',
        message: 'Erreur lors de la récupération des analyses'
      })
    }
  }

  /**
   * Calcule les corrélations (ex: Catégorie vs Potentiel)
   */
  private getCorrelations(questionnaires: SupplierQuestionnaire[]) {
    const correlations: Record<string, any> = {}
    
    questionnaires.forEach(q => {
      const cat = q.mainProductCategory
      let score = 0
      if (q.highMarginPotential) score++
      if (q.manageableShippingCosts) score++
      if (q.followsCurrentTrend) score++
      if (q.acceptableCompetition) score++

      if (!correlations[cat]) {
        correlations[cat] = { total: 0, sumScore: 0 }
      }
      correlations[cat].total++
      correlations[cat].sumScore += score
    })

    return Object.entries(correlations).map(([name, data]: [string, any]) => ({
      name,
      avgScore: Number((data.sumScore / data.total).toFixed(2)),
      count: data.total
    }))
  }

  /**
   * Calcule les distributions (ex: Répartition des scores)
   */
  private getDistributions(questionnaires: SupplierQuestionnaire[]) {
    const scores = [0, 1, 2, 3, 4]
    const dist = scores.map(s => ({ score: s, count: 0 }))

    questionnaires.forEach(q => {
      let score = 0
      if (q.highMarginPotential) score++
      if (q.manageableShippingCosts) score++
      if (q.followsCurrentTrend) score++
      if (q.acceptableCompetition) score++
      
      const item = dist.find(d => d.score === score)
      if (item) item.count++
    })

    return dist
  }

  /**
   * Récupère les options disponibles pour les filtres
   */
  async getFilterOptions({ response }: HttpContext) {
    try {
      const [categories, niches, criteria, searchMethods, supplierCriteria] = await Promise.all([
        SupplierQuestionnaire.query().distinct('main_product_category'),
        SupplierQuestionnaire.query().distinct('specific_niche'),
        SupplierQuestionnaire.query().distinct('critical_selection_criteria'),
        SupplierQuestionnaire.query().distinct('preferred_search_method'),
        SupplierQuestionnaire.query().distinct('most_important_supplier_criteria')
      ])

      return response.json({
        status: 'success',
        data: {
          categories: categories.map(c => c.mainProductCategory),
          niches: niches.map(n => n.specificNiche),
          criteria: criteria.map(c => c.criticalSelectionCriteria),
          searchMethods: searchMethods.map(m => m.preferredSearchMethod),
          supplierCriteria: supplierCriteria.map(c => c.mostImportantSupplierCriteria)
        }
      })
    } catch (error) {
      return response.status(500).json({
        status: 'error',
        message: 'Erreur lors de la récupération des options de filtre',
        error: error.message
      })
    }
  }

  /**
   * Méthodes utilitaires pour le calcul des statistiques
   */
  private countByField(questionnaires: SupplierQuestionnaire[], field: keyof SupplierQuestionnaire) {
    const counts: Record<string, number> = {}
    questionnaires.forEach(q => {
      const value = String(q[field])
      counts[value] = (counts[value] || 0) + 1
    })
    return Object.entries(counts).map(([key, value]) => ({ name: key, count: value }))
  }

  private countPotentialProducts(questionnaires: SupplierQuestionnaire[]) {
    let high = 0, med = 0, low = 0
    questionnaires.forEach(q => {
      let score = 0
      if (q.highMarginPotential) score++
      if (q.manageableShippingCosts) score++
      if (q.followsCurrentTrend) score++
      if (q.acceptableCompetition) score++
      if (score >= 3) high++
      else if (score >= 2) med++
      else low++
    })
    return [
      { name: 'Potentiel élevé', count: high },
      { name: 'Potentiel moyen', count: med },
      { name: 'Potentiel faible', count: low }
    ]
  }

  private countSourcePlatforms(questionnaires: SupplierQuestionnaire[]) {
    const counts: Record<string, number> = {}
    questionnaires.forEach(q => {
      const platforms = q.sourcingPlatforms || []
      platforms.forEach((p: string) => counts[p] = (counts[p] || 0) + 1)
    })
    return Object.entries(counts).map(([key, value]) => ({ name: key, count: value }))
  }

  private getTrendsOverTime(questionnaires: SupplierQuestionnaire[]) {
    const monthlyData: Record<string, any> = {}
    questionnaires.forEach(q => {
      const monthKey = DateTime.fromJSDate(q.createdAt.toJSDate()).toFormat('yyyy-MM')
      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = { date: monthKey, count: 0, categories: {} as Record<string, number> }
      }
      monthlyData[monthKey].count++
      const cat = q.mainProductCategory
      monthlyData[monthKey].categories[cat] = (monthlyData[monthKey].categories[cat] || 0) + 1
    })
    return Object.values(monthlyData)
  }
}
