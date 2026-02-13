import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'

/**
 * Modèle SupplierQuestionnaire
 * Représente un questionnaire de fournisseur dans l'application
 */
export default class SupplierQuestionnaire extends BaseModel {
  /**
   * Nom de la table associée au modèle
   */
  static table = 'supplier_questionnaires'

  /**
   * Colonnes du modèle
   */
  @column({ isPrimary: true })
  declare id: number

  // Section 1: Informations Générales
  @column()
  declare mainProductCategory: string

  @column()
  declare specificNiche: string

  // Section 2: Sélection des Produits
  @column()
  declare criticalSelectionCriteria: string

  @column()
  declare highMarginPotential: boolean

  @column()
  declare manageableShippingCosts: boolean

  @column()
  declare followsCurrentTrend: boolean

  @column()
  declare acceptableCompetition: boolean

  // Section 3: Sourcing et Fournisseurs
  @column({
    prepare: (value: string[] | string) => {
      return Array.isArray(value) ? JSON.stringify(value) : value
    },
    consume: (value: string) => {
      try {
        return JSON.parse(value)
      } catch {
        return value
      }
    },
  })
  declare sourcingPlatforms: string[]

  @column()
  declare preferredSearchMethod: string

  @column()
  declare mostImportantSupplierCriteria: string

  // Champs de métadonnées
  @column()
  declare status: string

  @column()
  declare notes: string | null
  
  // Email pour les notifications (optionnel)
  @column()
  declare email: string | null

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
