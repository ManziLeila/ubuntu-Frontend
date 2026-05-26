'use client';
import { createContext, useContext, useEffect, useState } from 'react';

export const SUPPORTED_LANGS = ['en', 'fr', 'rw'];

export const LANG_OPTIONS = [
  { code: 'en', label: 'English', shortLabel: 'ENGLISH', flag: '🇬🇧' },
  { code: 'fr', label: 'French', shortLabel: 'FRENCH', flag: '🇫🇷' },
  { code: 'rw', label: 'Kinyarwanda', shortLabel: 'KINYARWANDA', flag: '🇷🇼' },
];

export const TRANSLATIONS = {
  en: {
    // Sidebar nav
    nav_dashboard: 'Dashboard',
    nav_send: 'Send Money',
    nav_transfers: 'Transfers',
    nav_kyc: 'KYC',
    nav_beneficiaries: 'Beneficiaries',
    nav_rates: 'Rates',
    nav_profile: 'Profile',
    nav_clients: 'Clients',
    nav_commissions: 'Commissions',
    nav_float: 'Float',
    nav_users: 'Users',
    nav_fraud: 'Fraud',
    nav_aml: 'AML',
    nav_flagged: 'Flagged',
    nav_analytics: 'Analytics',
    nav_reports: 'Reports',
    nav_audit: 'Audit Log',
    nav_config: 'Config',
    nav_limits: 'Limits',
    nav_overview: 'Overview',
    nav_kyc_review: 'KYC Review',

    // TopBar
    tb_profile: 'Profile',
    tb_settings: 'Settings',
    tb_logout: 'Logout',

    // Dashboard
    dash_welcome: 'Welcome back',
    dash_overview: "Here's your account overview",
    dash_wallet: 'Wallet Balance',
    dash_completed: 'Completed',
    dash_pending: 'Pending',
    dash_kyc_status: 'KYC Status',
    dash_recent: 'Recent Transfers',
    dash_view_all: 'View all',
    dash_send_money: 'Send Money',
    dash_kyc_title: 'Complete your KYC verification',
    dash_kyc_desc: 'Verify your identity to unlock higher transfer limits and full platform access.',
    dash_kyc_cta: 'Verify now →',
    dash_no_transfers: 'No transfers yet.',
    dash_send_first: 'Send your first transfer',
    dash_not_started: 'Not Started',
    kyc_verification: 'KYC Verification',
    kyc_verification_status: 'Verification Status',
    kyc_under_review: 'Your KYC is under admin review. You will receive an email after approval or rejection.',
    kyc_approved: 'Your identity is verified. You can now send money.',
    kyc_submit_intro: 'Submit the following to initiate KYC process',
    status_under_review: 'Under Review',
    status_approved: 'Approved',
    status_rejected: 'Rejected',
    status_pending: 'Pending',
    status_requires_docs: 'More Info Needed',
    admin_kyc_queue: 'KYC Review Queue',
    admin_no_applications: 'No applications in this queue.',
    admin_applicant: 'Applicant',
    admin_risk_score: 'Risk Score',
    admin_status: 'Status',
    admin_submitted: 'Submitted',
    admin_reviewer: 'Reviewer',
    admin_actions: 'Actions',
    admin_view_details: 'View details',

    // Profile
    profile_title: 'My Profile',
    profile_personal: 'Personal Information',
    profile_security: 'Security',
    profile_name: 'Full Name',
    profile_email: 'Email Address',
    profile_phone: 'Phone Number',
    profile_country: 'Country',
    profile_role: 'Role',
    profile_since: 'Member since',
    profile_edit: 'Edit Profile',
    profile_save: 'Save Changes',
    profile_saving: 'Saving…',
    profile_cancel: 'Cancel',
    profile_pw_title: 'Change Password',
    profile_current_pw: 'Current Password',
    profile_new_pw: 'New Password',
    profile_confirm_pw: 'Confirm New Password',
    profile_update_pw: 'Update Password',
    profile_updating_pw: 'Updating…',
    profile_google_pw: 'Password login is not available for Google accounts.',

    // Landing page — nav
    land_about: 'About',
    land_corridors: 'Corridors',
    land_rates: 'Rates',
    land_contact: 'Contact',
    land_home: 'Home',
    land_rates_title: 'Transparent rates before you send',
    land_rates_desc: 'Rates are refreshed regularly and displayed before confirmation, so you always know the amount your recipient receives.',
    contact_heading: 'Contact Ubuntu International Exchange Ltd',
    contact_desc: 'For transfer assistance, agent onboarding, rates, compliance, or account verification, contact our Kigali office. Our team will review your request and guide you through the correct next step.',
    contact_support_1: 'Money transfer and payout support',
    contact_support_2: 'Agent application and onboarding assistance',
    contact_support_3: 'KYC, AML, and account verification guidance',
    contact_hours: 'Office hours',
    contact_hours_desc: 'Monday to Friday, 8:00 AM - 6:00 PM. For faster service, include your full name, country, and the reason for your inquiry.',
    contact_phone: 'Telephone',
    contact_email: 'Email',
    contact_office: 'Registered office',
    contact_phone_note: 'Speak directly with the office team.',
    contact_email_note: 'Best for documents and detailed inquiries.',
    contact_office_note: 'Open in Google Maps for directions.',
    contact_call: 'Call office',
    contact_email_us: 'Email us',
    land_become_agent: 'Become an Agent',
    land_login: 'Login',
    land_signup: 'Sign up',

    // Landing page — hero
    land_tagline: 'Empowering Diaspora · Unity in Every Transfer',
    land_hero_title: 'Send Money Home',
    land_hero_sub_title: 'Fast & Secure',
    land_hero_desc: "Rwanda's trusted international remittance platform. Competitive rates, real-time tracking, fully regulated.",
    land_send_now: 'Send Money Now',
    land_sign_in: 'Sign In',

    // Landing page — floating cards
    land_transfer_vol: 'Transfer Volume',
    land_processed: 'Processed annually',
    land_success_rate: 'Success Rate',
    land_tx_success: 'Transaction success',

    // Landing page — stats
    land_stat_customers: 'Active Customers',
    land_stat_countries: 'Countries Served',
    land_stat_delivery: 'Avg. Delivery Time',
    land_stat_compliant: 'Fully Compliant',

    // Landing page — global banner (hero → stats)
    land_global_title: 'Your money, moving across the world',
    land_global_desc: 'Trusted international remittances from Rwanda — competitive rates, real-time tracking, and a network that reaches the people who matter most.',

    // Landing page — services (image cards)
    land_services_tag: 'Our Services',
    land_services_title: 'Every way to send and receive money',
    land_services_subtitle: 'From digital wallets to cash pick-up — choose what works for you and your family.',
    land_svc_fx_title: 'Foreign Exchange',
    land_svc_fx_desc: 'Competitive rates with transparent fees when you convert currencies online or at our counters.',
    land_svc_wallet_title: 'Mobile Wallet',
    land_svc_wallet_desc: 'Track balances and transfers, pay out instantly, and manage your account securely from your phone.',
    land_svc_cash_title: 'Cash Pick-up',
    land_svc_cash_desc: 'Collect funds in cash at verified agents across Rwanda and our partner network.',
    land_svc_bank_title: 'Bank Transfer',
    land_svc_bank_desc: 'Send and receive directly to bank accounts with full traceability and regulatory compliance.',

    // Landing page — features
    land_why: 'Why Choose Us',
    land_features_title: 'Built for the African diaspora',
    land_feat1_title: 'Instant Delivery',
    land_feat1_desc: 'Real-time mobile money payouts to MTN, Airtel and major banks across Africa.',
    land_feat2_title: 'Regulated & Secure',
    land_feat2_desc: 'Licensed operator with full KYC/AML compliance and end-to-end encryption.',
    land_feat3_title: 'Best Exchange Rates',
    land_feat3_desc: 'Mid-market rates with transparent fees — no hidden costs, ever.',
    land_feat4_title: 'Agent Network',
    land_feat4_desc: 'Hundreds of verified cash agents across Rwanda for in-person support.',

    // Landing page — CTA
    land_cta_title: 'Start sending money today',
    land_cta_desc: 'Join thousands of Rwandans who trust Ubuntu International Exchange every day.',
    land_cta_btn: 'Create Free Account',

    // Common
    loading: 'Loading…',
    save: 'Save',
    cancel: 'Cancel',
    close: 'Close',
  },

  fr: {
    // Sidebar nav
    nav_dashboard: 'Tableau de bord',
    nav_send: "Envoyer de l'argent",
    nav_transfers: 'Transferts',
    nav_kyc: 'KYC',
    nav_beneficiaries: 'Bénéficiaires',
    nav_rates: 'Taux de change',
    nav_profile: 'Profil',
    nav_clients: 'Clients',
    nav_commissions: 'Commissions',
    nav_float: 'Float',
    nav_users: 'Utilisateurs',
    nav_fraud: 'Fraude',
    nav_aml: 'LCB-FT',
    nav_flagged: 'Signalés',
    nav_analytics: 'Analytiques',
    nav_reports: 'Rapports',
    nav_audit: 'Journal d\'audit',
    nav_config: 'Configuration',
    nav_limits: 'Limites',
    nav_overview: 'Vue d\'ensemble',
    nav_kyc_review: 'Révision KYC',

    // TopBar
    tb_profile: 'Profil',
    tb_settings: 'Paramètres',
    tb_logout: 'Déconnexion',

    // Dashboard
    dash_welcome: 'Bon retour',
    dash_overview: 'Voici un aperçu de votre compte',
    dash_wallet: 'Solde du portefeuille',
    dash_completed: 'Complétés',
    dash_pending: 'En attente',
    dash_kyc_status: 'Statut KYC',
    dash_recent: 'Transferts récents',
    dash_view_all: 'Voir tout',
    dash_send_money: "Envoyer de l'argent",
    dash_kyc_title: 'Complétez votre vérification KYC',
    dash_kyc_desc: "Vérifiez votre identité pour accéder à des limites de transfert plus élevées et à l'accès complet.",
    dash_kyc_cta: 'Vérifier maintenant →',
    dash_no_transfers: 'Aucun transfert pour le moment.',
    dash_send_first: 'Envoyez votre premier transfert',
    dash_not_started: 'Non commencé',
    kyc_verification: 'Verification KYC',
    kyc_verification_status: 'Statut de verification',
    kyc_under_review: 'Votre KYC est en cours de revue par un administrateur. Vous recevrez un email apres approbation ou rejet.',
    kyc_approved: 'Votre identite est verifiee. Vous pouvez maintenant envoyer de l argent.',
    kyc_submit_intro: 'Soumettez les informations suivantes pour lancer le processus KYC',
    status_under_review: 'En revue',
    status_approved: 'Approuve',
    status_rejected: 'Rejete',
    status_pending: 'En attente',
    status_requires_docs: 'Informations requises',
    admin_kyc_queue: 'File de revue KYC',
    admin_no_applications: 'Aucune application dans cette file.',
    admin_applicant: 'Demandeur',
    admin_risk_score: 'Score de risque',
    admin_status: 'Statut',
    admin_submitted: 'Soumis',
    admin_reviewer: 'Reviseur',
    admin_actions: 'Actions',
    admin_view_details: 'Voir details',

    // Profile
    profile_title: 'Mon profil',
    profile_personal: 'Informations personnelles',
    profile_security: 'Sécurité',
    profile_name: 'Nom complet',
    profile_email: 'Adresse e-mail',
    profile_phone: 'Numéro de téléphone',
    profile_country: 'Pays',
    profile_role: 'Rôle',
    profile_since: 'Membre depuis',
    profile_edit: 'Modifier le profil',
    profile_save: 'Sauvegarder',
    profile_saving: 'Sauvegarde…',
    profile_cancel: 'Annuler',
    profile_pw_title: 'Changer le mot de passe',
    profile_current_pw: 'Mot de passe actuel',
    profile_new_pw: 'Nouveau mot de passe',
    profile_confirm_pw: 'Confirmer le nouveau mot de passe',
    profile_update_pw: 'Mettre à jour',
    profile_updating_pw: 'Mise à jour…',
    profile_google_pw: 'La connexion par mot de passe n\'est pas disponible pour les comptes Google.',

    // Landing page — nav
    land_about: 'À propos',
    land_corridors: 'Corridors',
    land_rates: 'Taux',
    land_contact: 'Contact',
    land_home: 'Accueil',
    land_rates_title: 'Des taux transparents avant envoi',
    land_rates_desc: 'Les taux sont mis a jour regulierement et affiches avant confirmation, afin que vous sachiez toujours le montant recu.',
    contact_heading: 'Contacter Ubuntu International Exchange Ltd',
    contact_desc: 'Pour les transferts, l onboarding agent, les taux, la conformite ou la verification de compte, contactez notre bureau de Kigali. Notre equipe examinera votre demande et vous guidera.',
    contact_support_1: 'Support transferts et paiements',
    contact_support_2: 'Assistance candidature agent et onboarding',
    contact_support_3: 'Aide KYC, AML et verification de compte',
    contact_hours: 'Heures de bureau',
    contact_hours_desc: 'Lundi a vendredi, 8:00 - 18:00. Pour un service plus rapide, indiquez votre nom complet, pays et raison de votre demande.',
    contact_phone: 'Telephone',
    contact_email: 'Email',
    contact_office: 'Bureau enregistre',
    contact_phone_note: 'Parlez directement avec l equipe du bureau.',
    contact_email_note: 'Ideal pour les documents et demandes detaillees.',
    contact_office_note: 'Ouvrir dans Google Maps pour les directions.',
    contact_call: 'Appeler le bureau',
    contact_email_us: 'Envoyer un email',
    land_become_agent: 'Devenir Agent',
    land_login: 'Connexion',
    land_signup: "S'inscrire",

    // Landing page — hero
    land_tagline: 'Soutenir la diaspora · Unité dans chaque transfert',
    land_hero_title: 'Envoyez de l\'argent chez vous',
    land_hero_sub_title: 'Rapide & Sécurisé',
    land_hero_desc: "La plateforme de transfert international de confiance au Rwanda. Taux compétitifs, suivi en temps réel, entièrement réglementée.",
    land_send_now: 'Envoyer maintenant',
    land_sign_in: 'Se connecter',

    // Landing page — floating cards
    land_transfer_vol: 'Volume de transfert',
    land_processed: 'Traité annuellement',
    land_success_rate: 'Taux de succès',
    land_tx_success: 'Transactions réussies',

    // Landing page — stats
    land_stat_customers: 'Clients actifs',
    land_stat_countries: 'Pays desservis',
    land_stat_delivery: 'Délai moyen de livraison',
    land_stat_compliant: 'Entièrement conforme',

    // Landing page — global banner (hero → stats)
    land_global_title: 'Votre argent, partout dans le monde',
    land_global_desc: 'Transferts internationaux de confiance depuis le Rwanda — taux compétitifs, suivi en temps réel et un réseau qui rejoint vos proches.',

    // Landing page — services (image cards)
    land_services_tag: 'Nos services',
    land_services_title: 'Toutes les façons d\'envoyer et de recevoir',
    land_services_subtitle: 'Du portefeuille mobile au retrait en espèces — choisissez ce qui vous convient.',
    land_svc_fx_title: 'Change de devises',
    land_svc_fx_desc: 'Taux compétitifs et frais transparents pour vos conversions en ligne ou en agence.',
    land_svc_wallet_title: 'Portefeuille mobile',
    land_svc_wallet_desc: 'Suivez vos soldes et transferts, payez instantanément et gérez votre compte en toute sécurité.',
    land_svc_cash_title: 'Retrait en espèces',
    land_svc_cash_desc: 'Retirez vos fonds en cash chez nos agents vérifiés au Rwanda et dans notre réseau partenaire.',
    land_svc_bank_title: 'Virement bancaire',
    land_svc_bank_desc: 'Envoyez et recevez directement sur un compte bancaire avec traçabilité et conformité complètes.',

    // Landing page — features
    land_why: 'Pourquoi nous choisir',
    land_features_title: 'Conçu pour la diaspora africaine',
    land_feat1_title: 'Livraison instantanée',
    land_feat1_desc: 'Paiements mobile money en temps réel vers MTN, Airtel et les grandes banques africaines.',
    land_feat2_title: 'Réglementé & Sécurisé',
    land_feat2_desc: 'Opérateur agréé avec conformité KYC/AML complète et chiffrement de bout en bout.',
    land_feat3_title: 'Meilleurs taux de change',
    land_feat3_desc: 'Taux du marché interbancaire avec frais transparents — aucun coût caché.',
    land_feat4_title: 'Réseau d\'agents',
    land_feat4_desc: 'Des centaines d\'agents vérifiés au Rwanda pour un accompagnement en personne.',

    // Landing page — CTA
    land_cta_title: 'Commencez à envoyer de l\'argent aujourd\'hui',
    land_cta_desc: 'Rejoignez des milliers de Rwandais qui font confiance à Ubuntu International Exchange chaque jour.',
    land_cta_btn: 'Créer un compte gratuit',

    // Common
    loading: 'Chargement…',
    save: 'Sauvegarder',
    cancel: 'Annuler',
    close: 'Fermer',
  },

  rw: {
    // Sidebar nav
    nav_dashboard: 'Dashboard',
    nav_send: 'Ohereza amafaranga',
    nav_transfers: 'Kohereza',
    nav_kyc: 'KYC',
    nav_beneficiaries: 'Abakiriye',
    nav_rates: 'Ibipimo',
    nav_profile: 'Umwirondoro',
    nav_clients: 'Abakiriya',
    nav_commissions: 'Komisiyo',
    nav_float: 'Float',
    nav_users: 'Abakoresha',
    nav_fraud: 'Uburiganya',
    nav_aml: 'AML',
    nav_flagged: 'Byashyizwe akamenyetso',
    nav_analytics: 'Isesengura',
    nav_reports: 'Raporo',
    nav_audit: 'Inyandiko y\'igenzura',
    nav_config: 'Iboneza',
    nav_limits: 'Imipaka',
    nav_overview: 'Incamake',
    nav_kyc_review: 'Isuzuma rya KYC',

    // TopBar
    tb_profile: 'Umwirondoro',
    tb_settings: 'Iboneza',
    tb_logout: 'Gusohoka',

    // Dashboard
    dash_welcome: 'Murakaza neza',
    dash_overview: 'Dore incamake y\'konti yawe',
    dash_wallet: 'Amafaranga muri konti',
    dash_completed: 'Byarangiye',
    dash_pending: 'Bitegereje',
    dash_kyc_status: 'Imiterere ya KYC',
    dash_recent: 'Kohereza vuba aha',
    dash_view_all: 'Reba byose',
    dash_send_money: 'Ohereza amafaranga',
    dash_kyc_title: 'uzuza isuzuma rya KYC',
    dash_kyc_desc: 'Emeza umwirondoro wawe kugira ngo ubone imipaka yisumbuye yo kohereza n\'uburenganzira bwuzuye.',
    dash_kyc_cta: 'Emeza ubu →',
    dash_no_transfers: 'Nta kohereza urakoze.',
    dash_send_first: 'Ohereza ubwa mbere',
    dash_not_started: 'Ntibyatangiye',
    kyc_verification: 'Kwemeza KYC',
    kyc_verification_status: 'Imiterere y isuzuma',
    kyc_under_review: 'KYC yawe iri gusuzumwa n umuyobozi. Uzabona email nyuma yo kwemezwa cyangwa kwangwa.',
    kyc_approved: 'Umwirondoro wawe wemejwe. Ushobora kohereza amafaranga.',
    kyc_submit_intro: 'Ohereza ibi bikurikira kugira ngo utangire KYC',
    status_under_review: 'Iri gusuzumwa',
    status_approved: 'Byemejwe',
    status_rejected: 'Byanzwe',
    status_pending: 'Bitegereje',
    status_requires_docs: 'Hakenewe ibindi',
    admin_kyc_queue: 'Umurongo w isuzuma rya KYC',
    admin_no_applications: 'Nta busabe buri muri uyu murongo.',
    admin_applicant: 'Usaba',
    admin_risk_score: 'Igipimo cy ibyago',
    admin_status: 'Imiterere',
    admin_submitted: 'Byoherejwe',
    admin_reviewer: 'Usuzuma',
    admin_actions: 'Ibikorwa',
    admin_view_details: 'Reba ibisobanuro',

    // Profile
    profile_title: 'Umwirondoro wanjye',
    profile_personal: 'Amakuru yanjye',
    profile_security: 'Umutekano',
    profile_name: 'Amazina yuzuye',
    profile_email: 'Imeyili',
    profile_phone: 'Telefone',
    profile_country: 'Igihugu',
    profile_role: 'Uruhare',
    profile_since: 'Umunyamuryango kuva',
    profile_edit: 'Hindura umwirondoro',
    profile_save: 'Bika impinduka',
    profile_saving: 'Birabikwa…',
    profile_cancel: 'Hagarika',
    profile_pw_title: 'Hindura ijambo ry\'ibanga',
    profile_current_pw: 'Ijambo ry\'ibanga rya none',
    profile_new_pw: 'Ijambo ry\'ibanga rishya',
    profile_confirm_pw: 'Emeza ijambo ry\'ibanga rishya',
    profile_update_pw: 'Vugurura ijambo ry\'ibanga',
    profile_updating_pw: 'Biravugururwa…',
    profile_google_pw: 'Kwinjira n\'ijambo ry\'ibanga ntibishoboka kuri konti za Google.',

    // Landing page — nav
    land_about: 'Ibyerekeye',
    land_corridors: 'Inzira',
    land_rates: 'Ibipimo',
    land_contact: 'Twandikire',
    land_home: 'Ahabanza',
    land_rates_title: 'Ibipimo bisobanutse mbere yo kohereza',
    land_rates_desc: 'Ibipimo bivugururwa kenshi kandi bikagaragara mbere yo kwemeza, kugira ngo umenye amafaranga uwo woherereza yakira.',
    contact_heading: 'Twandikire Ubuntu International Exchange Ltd',
    contact_desc: 'Ku bufasha bwo kohereza amafaranga, kwiyandikisha nk umukozi, ibipimo, kubahiriza amategeko cyangwa kwemeza konti, twandikire ku biro byacu bya Kigali.',
    contact_support_1: 'Ubufasha bwo kohereza no kwishyura',
    contact_support_2: 'Ubufasha ku busabe no kwinjiza abakozi',
    contact_support_3: 'Ubufasha kuri KYC, AML no kwemeza konti',
    contact_hours: 'Amasaha y akazi',
    contact_hours_desc: 'Kuwa mbere kugeza kuwa gatanu, 8:00 - 18:00. Kugira ngo uhabwe serivisi vuba, shyiramo amazina yawe yuzuye, igihugu n impamvu utwandikiye.',
    contact_phone: 'Telefone',
    contact_email: 'Imeyili',
    contact_office: 'Ibiro byanditswe',
    contact_phone_note: 'Vugana n abakozi bo ku biro.',
    contact_email_note: 'Ni byiza ku nyandiko n ibibazo birambuye.',
    contact_office_note: 'Fungura muri Google Maps kugira ngo ubone inzira.',
    contact_call: 'Hamagara biro',
    contact_email_us: 'Twandikire kuri email',
    land_become_agent: 'Ba umukozi',
    land_login: 'Injira',
    land_signup: 'Iyandikishe',

    // Landing page — hero
    land_tagline: 'Gushyigikira diaspora · Ubumwe mu kohereza',
    land_hero_title: 'Ohereza amafaranga',
    land_hero_sub_title: 'Byihuse kandi bifite umutekano',
    land_hero_desc: 'Urubuga rwizewe rwo kohereza amafaranga mpuzamahanga mu Rwanda. Ibipimo byiza, gukurikirana mu gihe nyacyo, byagenzurwa neza.',
    land_send_now: 'Ohereza ubu',
    land_sign_in: 'Injira',

    // Landing page — floating cards
    land_transfer_vol: 'Umubare w\'amafaranga yoherejwe',
    land_processed: 'Byakozwe buri mwaka',
    land_success_rate: 'Igipimo cy\'intsinzi',
    land_tx_success: 'Kohereza byagenze neza',

    // Landing page — stats
    land_stat_customers: 'Abakiriya bakora',
    land_stat_countries: 'Ibihugu bikorwamo',
    land_stat_delivery: 'Igihe cy\'ahoherereza',
    land_stat_compliant: 'Byujuje amategeko',

    // Landing page — global banner (hero → stats)
    land_global_title: 'Amafaranga yawe, akagenda kwisi yose',
    land_global_desc: 'Kohereza amafaranga mpuzamahanga wizewe uhereye mu Rwanda — ibipimo byiza, gukurikirana mu gihe nyacyo, n\'urubuga rugera ku bo ukunda.',

    // Landing page — services (image cards)
    land_services_tag: 'Serivisi zacu',
    land_services_title: 'Uburyo bwohereza no kwakira amafaranga',
    land_services_subtitle: 'Kuva kuri mobile wallet kugeza ku gufata amafaranga mu ntoki — hitamo uburyo bukwiriye.',
    land_svc_fx_title: 'Ivunjisha ry\'amafaranga',
    land_svc_fx_desc: 'Ibipimo byiza n\'amafaranga asobanutse iyo uhinduye amafaranga kuri interineti cyangwa ku biro.',
    land_svc_wallet_title: 'Mobile Wallet',
    land_svc_wallet_desc: 'Kurikirana konti mu kohereza, wishyure byihuse, kandi ucunge konti yawe neza kuri telefone.',
    land_svc_cash_title: 'Gufata amafaranga mu ntoki',
    land_svc_cash_desc: 'Fata amafaranga mu ntoki ku bakozi bacu bemewe mu Rwanda n\'urubuga rw\'abafatanyabikorwa.',
    land_svc_bank_title: 'Kohereza kuri banki',
    land_svc_bank_desc: 'Ohereza no kwakira kuri konti za banki ufite uburenganzira bwo gukurikirana n\'amategeko.',

    // Landing page — features
    land_why: 'Impamvu yo guhitamo twe',
    land_features_title: 'Byubatswe ku bw\'abanyarwanda baba hanze',
    land_feat1_title: 'Kohereza byihuse',
    land_feat1_desc: 'Kwishyura mobile money mu gihe nyacyo kuri MTN, Airtel n\'amabanki manini mu Afurika.',
    land_feat2_title: 'Byagenzurwa kandi bifite umutekano',
    land_feat2_desc: 'Ikigo cyemewe gifite KYC/AML yuzuye n\'ibanga ryuzuye.',
    land_feat3_title: 'Ibipimo byiza by\'ivunjisha',
    land_feat3_desc: 'Ibipimo by\'isoko n\'amafaranga asobanutse — nta mafaranga yihishe.',
    land_feat4_title: 'Urusobe rw\'abakozi',
    land_feat4_desc: 'Abakozi benshi bemewe mu Rwanda bafasha mu buryo bw\'imbere.',

    // Landing page — CTA
    land_cta_title: 'Tangira kohereza amafaranga uyu munsi',
    land_cta_desc: 'Jya mu banyarwanda benshi bahisemo Ubuntu International Exchange buri munsi.',
    land_cta_btn: 'Fungura konti yubuntu kwisanzuye',

    // Common
    loading: 'Birapakira…',
    save: 'Bika',
    cancel: 'Hagarika',
    close: 'Funga',
  },
};

const LanguageContext = createContext({
  lang: 'en',
  t: TRANSLATIONS.en,
  setLanguage: () => {},
});

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    const saved = localStorage.getItem('ubuntu-lang');
    if (SUPPORTED_LANGS.includes(saved)) setLang(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLanguage = (code) => {
    if (!SUPPORTED_LANGS.includes(code)) return;
    setLang(code);
    localStorage.setItem('ubuntu-lang', code);
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        t: TRANSLATIONS[lang] ?? TRANSLATIONS.en,
        setLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);
