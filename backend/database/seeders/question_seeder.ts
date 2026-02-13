import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Question from '#models/question'
import QuestionOption from '#models/question_option'

export default class extends BaseSeeder {
  async run() {
    // Check if questions already exist
    const existing = await Question.query().count('* as total')
    if (Number(existing[0].$extras.total) > 0) {
      console.log('Questions already seeded, skipping...')
      return
    }

    // === SECTION 1: Informations Générales ===

    const q1 = await Question.create({
      key: 'mainProductCategory',
      label: 'Catégorie principale de produits',
      section: 'Informations Générales',
      type: 'select',
      sortOrder: 1,
      required: true,
      active: true,
    })
    await QuestionOption.createMany([
      { questionId: q1.id, label: 'Électronique', value: 'Électronique', sortOrder: 1 },
      { questionId: q1.id, label: 'Mode & Accessoires', value: 'Mode & Accessoires', sortOrder: 2 },
      { questionId: q1.id, label: 'Maison & Jardin', value: 'Maison & Jardin', sortOrder: 3 },
      { questionId: q1.id, label: 'Beauté & Soins', value: 'Beauté & Soins', sortOrder: 4 },
      { questionId: q1.id, label: 'Sport & Loisirs', value: 'Sport & Loisirs', sortOrder: 5 },
      { questionId: q1.id, label: 'Autre', value: 'Autre', sortOrder: 6 },
    ])

    const q2 = await Question.create({
      key: 'specificNiche',
      label: 'Sous-niche ou domaine spécifique',
      section: 'Informations Générales',
      type: 'select',
      sortOrder: 2,
      required: true,
      active: true,
    })
    await QuestionOption.createMany([
      { questionId: q2.id, label: 'Produits premium/luxe', value: 'Produits premium/luxe', sortOrder: 1 },
      { questionId: q2.id, label: 'Écologiques/durables', value: 'Écologiques/durables', sortOrder: 2 },
      { questionId: q2.id, label: 'Intelligents/connected', value: 'Intelligents/connected', sortOrder: 3 },
      { questionId: q2.id, label: 'Personnalisés', value: 'Personnalisés', sortOrder: 4 },
      { questionId: q2.id, label: 'Pour enfants', value: 'Pour enfants', sortOrder: 5 },
      { questionId: q2.id, label: 'Pour animaux', value: 'Pour animaux', sortOrder: 6 },
    ])

    // === SECTION 2: Sélection des Produits ===

    const q3 = await Question.create({
      key: 'criticalSelectionCriteria',
      label: 'Critère de sélection le plus critique',
      section: 'Sélection des Produits',
      type: 'radio',
      sortOrder: 3,
      required: true,
      active: true,
    })
    await QuestionOption.createMany([
      { questionId: q3.id, label: 'Prix et marge bénéficiaire', value: 'Prix et marge bénéficiaire', sortOrder: 1 },
      { questionId: q3.id, label: 'Poids et taille (frais de port)', value: 'Poids et taille (frais de port)', sortOrder: 2 },
      { questionId: q3.id, label: "Facilité d'approvisionnement", value: "Facilité d'approvisionnement", sortOrder: 3 },
      { questionId: q3.id, label: 'Durabilité et qualité', value: 'Durabilité et qualité', sortOrder: 4 },
      { questionId: q3.id, label: 'Potentiel de personnalisation', value: 'Potentiel de personnalisation', sortOrder: 5 },
    ])

    await Question.create({
      key: 'highMarginPotential',
      label: 'Le produit offre une marge élevée',
      section: 'Sélection des Produits',
      type: 'checkbox',
      sortOrder: 4,
      required: false,
      active: true,
    })

    await Question.create({
      key: 'manageableShippingCosts',
      label: 'Les coûts/frais de port sont gérables',
      section: 'Sélection des Produits',
      type: 'checkbox',
      sortOrder: 5,
      required: false,
      active: true,
    })

    await Question.create({
      key: 'followsCurrentTrend',
      label: 'Le produit suit une tendance actuelle',
      section: 'Sélection des Produits',
      type: 'checkbox',
      sortOrder: 6,
      required: false,
      active: true,
    })

    await Question.create({
      key: 'acceptableCompetition',
      label: 'La concurrence est acceptable',
      section: 'Sélection des Produits',
      type: 'checkbox',
      sortOrder: 7,
      required: false,
      active: true,
    })

    // === SECTION 3: Sourcing et Fournisseurs ===

    const q8 = await Question.create({
      key: 'sourcingPlatforms',
      label: 'Plateformes de sourcing prévues',
      section: 'Sourcing et Fournisseurs',
      type: 'checkbox',
      sortOrder: 8,
      required: true,
      active: true,
    })
    await QuestionOption.createMany([
      { questionId: q8.id, label: 'AliExpress', value: 'AliExpress', sortOrder: 1 },
      { questionId: q8.id, label: '1688.com', value: '1688.com', sortOrder: 2 },
      { questionId: q8.id, label: 'Taobao', value: 'Taobao', sortOrder: 3 },
      { questionId: q8.id, label: 'Alibaba', value: 'Alibaba', sortOrder: 4 },
      { questionId: q8.id, label: 'Autre', value: 'Autre', sortOrder: 5 },
    ])

    const q9 = await Question.create({
      key: 'preferredSearchMethod',
      label: 'Méthode de recherche préférée',
      section: 'Sourcing et Fournisseurs',
      type: 'radio',
      sortOrder: 9,
      required: true,
      active: true,
    })
    await QuestionOption.createMany([
      { questionId: q9.id, label: 'Purement en ligne', value: 'Purement en ligne', sortOrder: 1 },
      { questionId: q9.id, label: 'Salons professionnels', value: 'Salons professionnels', sortOrder: 2 },
      { questionId: q9.id, label: 'Réseaux de contact', value: 'Réseaux de contact', sortOrder: 3 },
      { questionId: q9.id, label: 'Agence de sourcing', value: 'Agence de sourcing', sortOrder: 4 },
    ])

    const q10 = await Question.create({
      key: 'mostImportantSupplierCriteria',
      label: "Critère d'évaluation fournisseur le plus important",
      section: 'Sourcing et Fournisseurs',
      type: 'radio',
      sortOrder: 10,
      required: true,
      active: true,
    })
    await QuestionOption.createMany([
      { questionId: q10.id, label: 'Expérience / Ancienneté', value: 'Expérience / Ancienneté', sortOrder: 1 },
      { questionId: q10.id, label: 'Certifications (ISO, etc.)', value: 'Certifications (ISO, etc.)', sortOrder: 2 },
      { questionId: q10.id, label: 'Capacité de production', value: 'Capacité de production', sortOrder: 3 },
      { questionId: q10.id, label: 'Prix', value: 'Prix', sortOrder: 4 },
      { questionId: q10.id, label: 'Qualité des échantillons', value: 'Qualité des échantillons', sortOrder: 5 },
    ])

    await Question.create({
      key: 'email',
      label: 'Email pour recevoir un résumé (optionnel)',
      section: 'Sourcing et Fournisseurs',
      type: 'email',
      sortOrder: 11,
      required: false,
      active: true,
    })

    await Question.create({
      key: 'notes',
      label: 'Notes additionnelles (optionnel)',
      section: 'Sourcing et Fournisseurs',
      type: 'textarea',
      sortOrder: 12,
      required: false,
      active: true,
    })

    console.log('✅ Questions seeded successfully (12 questions)')
  }
}
