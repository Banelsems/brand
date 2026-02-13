import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'questions'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.string('key').notNullable().unique()
      table.string('label').notNullable()
      table.string('section').notNullable()
      table.enum('type', ['select', 'radio', 'checkbox', 'text', 'textarea', 'email']).notNullable()
      table.integer('sort_order').notNullable().defaultTo(0)
      table.boolean('required').notNullable().defaultTo(true)
      table.boolean('active').notNullable().defaultTo(true)
      table.timestamp('created_at')
      table.timestamp('updated_at')
    })

    this.schema.createTable('question_options', (table) => {
      table.increments('id')
      table.integer('question_id').unsigned().references('id').inTable('questions').onDelete('CASCADE')
      table.string('label').notNullable()
      table.string('value').notNullable()
      table.integer('sort_order').notNullable().defaultTo(0)
      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTableIfExists('question_options')
    this.schema.dropTableIfExists(this.tableName)
  }
}
