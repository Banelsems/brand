import mail from '@adonisjs/mail/services/main'
import env from '#start/env'
import SupplierQuestionnaire from '#models/supplier_questionnaire'

/**
 * Service pour l'envoi d'emails utilisant le service Mail d'AdonisJS
 */
export default class MailService {
  /**
   * Envoie un email de remerciement avec un résumé du questionnaire
   */
  public static async sendThankYouEmail(questionnaire: SupplierQuestionnaire) {
    // Ne rien faire si l'email n'est pas fourni
    if (!questionnaire.email) {
      return
    }

    // Créer le résumé du questionnaire
    const summary = this.createQuestionnaireSummary(questionnaire)

    // Envoyer l'email via le service Mail d'AdonisJS
    await mail.send((message) => {
      message
        .from(`"${env.get('FROM_NAME')}" <${env.get('FROM_EMAIL')}>`)
        .to(questionnaire.email!)
        .subject('Merci pour votre questionnaire fournisseur')
        .html(`
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #3B82F6;">Merci pour votre questionnaire!</h2>
            <p>Nous avons bien reçu vos réponses au questionnaire fournisseur. Voici un résumé de vos informations:</p>
            
            ${summary}
            
            <p>Nous vous contacterons prochainement pour discuter des prochaines étapes.</p>
            
            <p style="margin-top: 30px;">Cordialement,<br>L'équipe BrandSourcing</p>
          </div>
        `)
    })
  }

  /**
   * Envoie un email de notification aux administrateurs
   */
  public static async sendAdminNotification(questionnaire: SupplierQuestionnaire) {
    const notificationEmails = env.get('NOTIFICATION_EMAILS', '').split(',').filter(Boolean)

    // Ne rien faire s'il n'y a pas d'emails de notification configurés
    if (notificationEmails.length === 0) {
      return
    }

    // Créer le résumé du questionnaire
    const summary = this.createQuestionnaireSummary(questionnaire)

    // Envoyer l'email aux administrateurs
    await mail.send((message) => {
      message
        .from(`"${env.get('FROM_NAME')}" <${env.get('FROM_EMAIL')}>`)
        .to(notificationEmails.join(','))
        .subject('Nouveau questionnaire fournisseur soumis')
        .html(`
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #3B82F6;">Nouveau questionnaire fournisseur</h2>
            <p>Un nouveau questionnaire fournisseur a été soumis. Voici un résumé des informations:</p>
            
            ${summary}
            
            <p style="margin-top: 20px;">Email du répondant: ${questionnaire.email || 'Non fourni'}</p>
            <p>Date de soumission: ${questionnaire.createdAt.toFormat('dd/MM/yyyy HH:mm')}</p>
          </div>
        `)
    })
  }

  /**
   * Crée un résumé HTML du questionnaire
   */
  private static createQuestionnaireSummary(questionnaire: SupplierQuestionnaire): string {
    return `
      <div style="background-color: #F3F4F6; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3 style="color: #4B5563; margin-top: 0;">Informations Générales</h3>
        <ul style="list-style-type: none; padding-left: 0;">
          <li style="margin-bottom: 10px;"><strong>Catégorie principale:</strong> ${questionnaire.mainProductCategory}</li>
          <li style="margin-bottom: 10px;"><strong>Niche spécifique:</strong> ${questionnaire.specificNiche}</li>
        </ul>
        
        <h3 style="color: #4B5563;">Sélection des Produits</h3>
        <ul style="list-style-type: none; padding-left: 0;">
          <li style="margin-bottom: 10px;"><strong>Critère de sélection critique:</strong> ${questionnaire.criticalSelectionCriteria}</li>
          <li style="margin-bottom: 5px;"><strong>Potentiel de marge élevée:</strong> ${questionnaire.highMarginPotential ? 'Oui' : 'Non'}</li>
          <li style="margin-bottom: 5px;"><strong>Coûts d'expédition gérables:</strong> ${questionnaire.manageableShippingCosts ? 'Oui' : 'Non'}</li>
          <li style="margin-bottom: 5px;"><strong>Suit une tendance actuelle:</strong> ${questionnaire.followsCurrentTrend ? 'Oui' : 'Non'}</li>
          <li style="margin-bottom: 10px;"><strong>Concurrence acceptable:</strong> ${questionnaire.acceptableCompetition ? 'Oui' : 'Non'}</li>
        </ul>
        
        <h3 style="color: #4B5563;">Sourcing et Fournisseurs</h3>
        <ul style="list-style-type: none; padding-left: 0;">
          <li style="margin-bottom: 10px;"><strong>Plateformes de sourcing:</strong> ${Array.isArray(questionnaire.sourcingPlatforms) ? questionnaire.sourcingPlatforms.join(', ') : questionnaire.sourcingPlatforms}</li>
          <li style="margin-bottom: 10px;"><strong>Méthode de recherche préférée:</strong> ${questionnaire.preferredSearchMethod}</li>
          <li style="margin-bottom: 10px;"><strong>Critère fournisseur le plus important:</strong> ${questionnaire.mostImportantSupplierCriteria}</li>
        </ul>
        
        ${questionnaire.notes ? `
        <h3 style="color: #4B5563;">Notes additionnelles</h3>
        <p style="margin-top: 5px;">${questionnaire.notes}</p>
        ` : ''}
      </div>
    `
  }
}
