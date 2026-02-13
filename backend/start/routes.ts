/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'

/**
 * Route par défaut pour vérifier que l'API fonctionne
 */
router.get('/', async () => 'It works!')

/**
 * Routes API pour les questionnaires fournisseurs
 */
router
  .group(() => {
    router.post('/questionnaires', '#controllers/questionnaires_controller.store')
    router.get('/questionnaires', '#controllers/questionnaires_controller.index')
    router.get('/questionnaires/export/csv', '#controllers/questionnaires_controller.exportCsv')
    router.get('/questionnaires/:id', '#controllers/questionnaires_controller.show')

    router.get('/questions', '#controllers/questions_controller.index')
    router.post('/questions', '#controllers/questions_controller.store')
    router.put('/questions/:id', '#controllers/questions_controller.update')
    router.delete('/questions/:id', '#controllers/questions_controller.destroy')

    router.get('/analytics/stats', '#controllers/analytics_controller.getStats')
    router.get('/analytics/filter-options', '#controllers/analytics_controller.getFilterOptions')
    router.post('/analytics/save', '#controllers/analytics_controller.saveAnalysis')
    router.get('/analytics/saved', '#controllers/analytics_controller.listSavedAnalyses')
    router.get('/analytics/saved/:shareId', '#controllers/analytics_controller.getSavedAnalysis')
  })
  .prefix('/api')
