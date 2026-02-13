import { DateTime } from 'luxon'
import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import QuestionOption from './question_option.js'

export default class Question extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare key: string

  @column()
  declare label: string

  @column()
  declare section: string

  @column()
  declare type: 'select' | 'radio' | 'checkbox' | 'text' | 'textarea' | 'email'

  @column()
  declare sortOrder: number

  @column()
  declare required: boolean

  @column()
  declare active: boolean

  @hasMany(() => QuestionOption)
  declare options: HasMany<typeof QuestionOption>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
