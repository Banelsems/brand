import { HttpContext } from '@adonisjs/core/http'
import Question from '#models/question'
import QuestionOption from '#models/question_option'

export default class QuestionsController {
  async index({ response }: HttpContext) {
    try {
      const questions = await Question.query()
        .preload('options', (q) => q.orderBy('sort_order', 'asc'))
        .orderBy('sort_order', 'asc')

      return response.json({ status: 'success', data: questions })
    } catch (error) {
      return response.status(500).json({ status: 'error', message: 'Erreur lors de la récupération des questions' })
    }
  }

  async store({ request, response }: HttpContext) {
    try {
      const { key, label, section, type, sortOrder, required, active, options } = request.body()

      const question = await Question.create({
        key,
        label,
        section,
        type,
        sortOrder: sortOrder ?? 0,
        required: required ?? true,
        active: active ?? true,
      })

      if (options && Array.isArray(options) && options.length > 0) {
        await QuestionOption.createMany(
          options.map((opt: any, idx: number) => ({
            questionId: question.id,
            label: opt.label,
            value: opt.value || opt.label,
            sortOrder: opt.sortOrder ?? idx,
          }))
        )
      }

      await question.load('options')
      return response.status(201).json({ status: 'success', data: question })
    } catch (error: any) {
      if (error.code === 'SQLITE_CONSTRAINT_UNIQUE' || error.code === 'ER_DUP_ENTRY') {
        return response.status(422).json({ status: 'error', message: 'Une question avec cette clé existe déjà' })
      }
      return response.status(500).json({ status: 'error', message: 'Erreur lors de la création de la question' })
    }
  }

  async update({ params, request, response }: HttpContext) {
    try {
      const question = await Question.findOrFail(params.id)
      const { key, label, section, type, sortOrder, required, active, options } = request.body()

      question.merge({
        ...(key !== undefined && { key }),
        ...(label !== undefined && { label }),
        ...(section !== undefined && { section }),
        ...(type !== undefined && { type }),
        ...(sortOrder !== undefined && { sortOrder }),
        ...(required !== undefined && { required }),
        ...(active !== undefined && { active }),
      })
      await question.save()

      if (options !== undefined && Array.isArray(options)) {
        // Delete existing options and recreate
        await QuestionOption.query().where('question_id', question.id).delete()
        if (options.length > 0) {
          await QuestionOption.createMany(
            options.map((opt: any, idx: number) => ({
              questionId: question.id,
              label: opt.label,
              value: opt.value || opt.label,
              sortOrder: opt.sortOrder ?? idx,
            }))
          )
        }
      }

      await question.load('options')
      return response.json({ status: 'success', data: question })
    } catch (error: any) {
      if (error.status === 404 || error.code === 'E_ROW_NOT_FOUND') {
        return response.status(404).json({ status: 'error', message: 'Question non trouvée' })
      }
      return response.status(500).json({ status: 'error', message: 'Erreur lors de la mise à jour' })
    }
  }

  async destroy({ params, response }: HttpContext) {
    try {
      const question = await Question.findOrFail(params.id)
      await question.delete()
      return response.json({ status: 'success', message: 'Question supprimée' })
    } catch (error: any) {
      if (error.status === 404 || error.code === 'E_ROW_NOT_FOUND') {
        return response.status(404).json({ status: 'error', message: 'Question non trouvée' })
      }
      return response.status(500).json({ status: 'error', message: 'Erreur lors de la suppression' })
    }
  }
}
