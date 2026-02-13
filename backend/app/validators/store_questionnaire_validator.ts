import vine from '@vinejs/vine'

/**
 * Validateur pour la création d'un questionnaire fournisseur
 * Inclut des messages d'erreur en français
 */
export const storeQuestionnaireValidator = vine.compile(
  vine.object({
    // Section 1: Informations Générales
    mainProductCategory: vine.enum([
      'Électronique',
      'Mode & Accessoires',
      'Maison & Jardin',
      'Beauté & Soins',
      'Sport & Loisirs',
      'Autre'
    ]),
    specificNiche: vine.enum([
      'Produits premium/luxe',
      'Écologiques/durables',
      'Intelligents/connected',
      'Personnalisés',
      'Pour enfants',
      'Pour animaux'
    ]),

    // Section 2: Sélection des Produits
    criticalSelectionCriteria: vine.string().trim().minLength(2).maxLength(100),
    highMarginPotential: vine.boolean(),
    manageableShippingCosts: vine.boolean(),
    followsCurrentTrend: vine.boolean(),
    acceptableCompetition: vine.boolean(),

    // Section 3: Sourcing et Fournisseurs
    sourcingPlatforms: vine.array(vine.string()).minLength(1),
    preferredSearchMethod: vine.enum([
      'Purement en ligne',
      'Salons professionnels',
      'Réseaux de contact',
      'Agence de sourcing'
    ]),
    mostImportantSupplierCriteria: vine.enum([
      'Expérience / Ancienneté',
      'Certifications (ISO, etc.)',
      'Capacité de production',
      'Prix',
      'Qualité des échantillons'
    ]),

    // Champs optionnels
    notes: vine.string().trim().maxLength(1000).optional(),
    email: vine.string().trim().email().optional(),
  })
)

/**
 * Messages d'erreur personnalisés en français
 */
export const customMessages = {
  'required': 'Le champ {{ field }} est obligatoire',
  'string': 'Le champ {{ field }} doit être une chaîne de caractères',
  'minLength': 'Le champ {{ field }} doit contenir au moins {{ min }} caractères',
  'maxLength': 'Le champ {{ field }} ne peut pas dépasser {{ max }} caractères',
  'boolean': 'Le champ {{ field }} doit être un booléen (vrai/faux)',
  'array': 'Le champ {{ field }} doit être une liste',
  'array.minLength': 'Vous devez sélectionner au moins {{ min }} option pour {{ field }}',
  'email.email': 'Veuillez entrer une adresse email valide',
  'enum': 'La valeur sélectionnée pour {{ field }} n\'est pas valide',
  'sourcingPlatforms.array': 'Vous devez sélectionner au moins une plateforme de sourcing',
  'sourcingPlatforms.minLength': 'Vous devez sélectionner au moins une plateforme de sourcing',
}
