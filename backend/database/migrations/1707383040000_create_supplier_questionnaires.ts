import { BaseSchema } from '@adonisjs/lucid/schema'

/**
 * Migration pour la création de la table des questionnaires fournisseurs
 */
export default class extends BaseSchema {
  protected tableName = 'supplier_questionnaires'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      // Section 1: Informations Générales
      table.string('main_product_category').notNullable().comment('Catégorie principale de produits')
      table.string('specific_niche').notNullable().comment('Sous-niche ou domaine spécifique')

      // Section 2: Sélection des Produits
      table.string('critical_selection_criteria').notNullable().comment('Critère de sélection le plus critique')
      table.boolean('high_margin_potential').notNullable().defaultTo(false)
        .comment('Affirmation A : Le produit offre une marge élevée')
      table.boolean('manageable_shipping_costs').notNullable().defaultTo(false)
        .comment('Affirmation B : Les coûts/frais de port sont gérables')
      table.boolean('follows_current_trend').notNullable().defaultTo(false)
        .comment('Affirmation C : Le produit suit une tendance actuelle')
      table.boolean('acceptable_competition').notNullable().defaultTo(false)
        .comment('Affirmation D : La concurrence est acceptable')

      // Section 3: Sourcing et Fournisseurs
      table.json('sourcing_platforms').notNullable()
        .comment('Plateformes de sourcing prévues (format JSON)')
      table.string('preferred_search_method').notNullable()
        .comment('Méthode de recherche préférée')
      table.string('most_important_supplier_criteria').notNullable()
        .comment('Critère d\'évaluation fournisseur le plus important')

      // Champs de métadonnées
      table.string('status').defaultTo('pending').comment('Statut du questionnaire')
      table.text('notes').nullable().comment('Notes additionnelles')

      /**
       * Champs de timestamps pour le suivi des modifications
       */
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
