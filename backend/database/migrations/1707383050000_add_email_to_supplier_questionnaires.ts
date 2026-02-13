import { BaseSchema } from '@adonisjs/lucid/schema'

/**
 * Migration pour ajouter un champ email optionnel à la table des questionnaires fournisseurs
 */
export default class extends BaseSchema {
  protected tableName = 'supplier_questionnaires'

  async up() {
    this.schema.alterTable(this.tableName, (table) => {
      // Ajout du champ email optionnel
      table.string('email', 255).nullable().comment('Email de l\'utilisateur pour les notifications')
    })
  }

  async down() {
    this.schema.alterTable(this.tableName, (table) => {
      table.dropColumn('email')
    })
  }
}
