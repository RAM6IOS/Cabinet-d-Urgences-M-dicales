import type { Language, PageRoute } from '../types';

export interface TranslationSchema {
  routeTitles: Record<PageRoute, string>;
  header: {
    brandTitle: string;
    brandSubtitle: string;
    mainNavLabel: string;
    mobileNavLabel: string;
    navAccueil: string;
    navCabinet: string;
    navServices: string;
    navInfos: string;
    navContact: string;
    navRdv: string;
    ctaContact: string;
    ctaCallShort: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  footer: {
    clinicName: string;
    addressLine1: string;
    addressLine2: string;
    quickNavTitle: string;
    footerNavLabel: string;
    contactTitle: string;
    facebookLabel: string;
    copyright: string;
    linkAccueil: string;
    linkCabinet: string;
    linkServices: string;
    linkContact: string;
    linkRdv: string;
  };
  emergency: {
    title: string;
    description: string;
  };
  toast: {
    callTitle: string;
    facebookTitle: string;
    facebookDetail: string;
    close: string;
  };
  imageFallback: {
    clinicLabel: string;
  };
  accueil: {
    badge: string;
    h1: string;
    subtitle: string;
    callBtn: string;
    locateBtn: string;
    addressShort: string;
    heroImageAlt: string;
    heroImageFallback: string;
    introTitle: string;
    introDesc: string;
    card1Title: string;
    card1Desc: string;
    card2Title: string;
    card2Desc: string;
    card3Title: string;
    card3Desc: string;
    quickServicesTitle: string;
    quickServicesDesc: string;
    quickServicesCta: string;
    quickRdvTitle: string;
    quickRdvDesc: string;
    quickRdvCta: string;
  };
  leCabinet: {
    badge: string;
    h1: string;
    subtitle: string;
    approachTitle: string;
    approachP1: string;
    approachP2: string;
    doctorName: string;
    doctorSubtitle: string;
    doctorNote: string;
    contactBtn: string;
    examImageAlt: string;
    examImageFallback: string;
    envTitle: string;
    envDesc: string;
    envCta: string;
    receptionImageAlt: string;
    receptionImageFallback: string;
  };
  nosServices: {
    badge: string;
    h1: string;
    subtitle: string;
    generalTitle: string;
    generalDesc: string;
    generalCta: string;
    emergencyTitle: string;
    emergencyDesc: string;
    emergencyCta: string;
    infoTitle: string;
    infoDesc: string;
    infoCta: string;
  };
  prendreContact: {
    badge: string;
    h1: string;
    subtitle: string;
    phoneLabel: string;
    phoneDesc: string;
    addressLabel: string;
    addressLine1: string;
    addressLine2: string;
    hoursLabel: string;
    hoursDesc: string;
    whatsappBtn: string;
    whatsappNote: string;
    mapsTitle: string;
    mapsAddress: string;
    mapsCity: string;
    mapsOpen: string;
    formTitle: string;
    formSubtitle: string;
    privacyAlert: string;
    successTitle: string;
    successDesc: string;
    successHomeBtn: string;
    successResetBtn: string;
    nameLabel: string;
    namePlaceholder: string;
    nameError: string;
    phoneFieldLabel: string;
    phonePlaceholder: string;
    phoneError: string;
    reasonLabel: string;
    reasonPlaceholder: string;
    reasonOptions: {
      info: string;
      horaires: string;
      administratif: string;
    };
    reasonError: string;
    messageLabel: string;
    messagePlaceholder: string;
    messageError: string;
    submitBtn: string;
    rdvLink: string;
  };
  demandeRdv: {
    badge: string;
    h1: string;
    subtitle: string;
    infoAlert: string;
    successTitle: string;
    successLead: string;
    successWarning: string;
    summaryPatient: string;
    summaryPhone: string;
    summaryDate: string;
    summarySlot: string;
    summaryType: string;
    homeBtn: string;
    newRequestBtn: string;
    nameLabel: string;
    namePlaceholder: string;
    nameError: string;
    phoneLabel: string;
    phonePlaceholder: string;
    phoneError: string;
    dateLabel: string;
    dateError: string;
    slotLabel: string;
    slotPlaceholder: string;
    slotOptions: {
      morning: string;
      earlyAfternoon: string;
      lateAfternoon: string;
    };
    slotError: string;
    typeLabel: string;
    typePlaceholder: string;
    typeOptions: {
      general: string;
      admin: string;
    };
    typeError: string;
    submitBtn: string;
    backHomeLink: string;
    howTitle: string;
    step1: string;
    step2: string;
    step3: string;
    directAnswerLabel: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  fr: {
    routeTitles: {
      accueil: "Accueil — Cabinet d'Urgences Médicales Dr Ouzeri",
      'le-cabinet': "Le Cabinet — Cabinet d'Urgences Médicales Dr Ouzeri",
      'nos-services': "Nos Services — Cabinet d'Urgences Médicales Dr Ouzeri",
      'prendre-contact': "Prendre Contact — Cabinet d'Urgences Médicales Dr Ouzeri",
      'demande-rendez-vous': "Demande de Rendez-vous — Cabinet d'Urgences Médicales Dr Ouzeri",
    },
    header: {
      brandTitle: 'Dr Ouzeri',
      brandSubtitle: 'Urgences Médicales · Boufarik',
      mainNavLabel: 'Navigation principale',
      mobileNavLabel: 'Navigation mobile',
      navAccueil: 'Accueil',
      navCabinet: 'Le Cabinet',
      navServices: 'Nos Services',
      navInfos: 'Informations Pratiques',
      navContact: 'Contact',
      navRdv: 'Demande de rendez-vous',
      ctaContact: 'Contacter le cabinet',
      ctaCallShort: 'Appeler',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      languageLabel: 'Changer de langue',
    },
    footer: {
      clinicName: "Cabinet d'Urgences Médicales Dr Ouzeri",
      addressLine1: '83, Rue Si Ben Youcef',
      addressLine2: 'Boufarik, Blida, Algérie',
      quickNavTitle: 'Navigation rapide',
      footerNavLabel: 'Liens du pied de page',
      contactTitle: 'Contact',
      facebookLabel: 'Page Facebook du cabinet',
      copyright: "© 2026 Cabinet d'Urgences Médicales Dr Ouzeri — Boufarik, Blida, Algérie.",
      linkAccueil: 'Accueil',
      linkCabinet: 'Le Cabinet',
      linkServices: 'Nos Services',
      linkContact: 'Prendre Contact',
      linkRdv: 'Demande de Rendez-vous',
    },
    emergency: {
      title: "Besoin d'une assistance médicale urgente ?",
      description:
        "Pour toute situation nécessitant une intervention immédiate, contactez directement les services d'urgence compétents. Les formulaires en ligne ne sont pas destinés aux urgences médicales.",
    },
    toast: {
      callTitle: 'Appel vers le cabinet',
      facebookTitle: 'Page Facebook du cabinet',
      facebookDetail: "Lien confirmé au 0669 94 83 09",
      close: 'Fermer',
    },
    imageFallback: {
      clinicLabel: "Cabinet d'Urgences Médicales Dr Ouzeri — Boufarik",
    },
    accueil: {
      badge: "Cabinet d'Urgences Médicales · Boufarik, Blida",
      h1: 'Votre santé, notre priorité.',
      subtitle:
        "Le Cabinet d'Urgences Médicales Dr Ouzeri vous accueille à Boufarik. Retrouvez toutes les informations pratiques et contactez notre équipe.",
      callBtn: 'Appeler le cabinet',
      locateBtn: 'Nous localiser',
      addressShort: '83, Rue Si Ben Youcef, Boufarik',
      heroImageAlt: 'Consultation médicale au Cabinet Dr Ouzeri à Boufarik',
      heroImageFallback: 'Consultation médicale au Cabinet Dr Ouzeri',
      introTitle: 'Un accueil médical de proximité à Boufarik',
      introDesc:
        "Le Cabinet d'Urgences Médicales Dr Ouzeri s'engage à offrir aux patients une écoute attentive, une orientation claire et un accès simplifié aux informations essentielles du cabinet.",
      card1Title: 'Écoute et accueil',
      card1Desc:
        'Une prise en charge centrée sur le patient, dans un cadre calme, structuré et respectueux de votre confidentialité.',
      card2Title: 'Orientation claire',
      card2Desc:
        "Retrouvez facilement les pôles de médecine générale et de médecine d'urgence ainsi que les modalités de contact du cabinet.",
      card3Title: 'Ancrage local',
      card3Desc:
        'Situé au 83, Rue Si Ben Youcef à Boufarik, dans la wilaya de Blida, avec accès direct par téléphone.',
      quickServicesTitle: 'Découvrir nos services',
      quickServicesDesc:
        "Consultez la présentation des domaines du cabinet : médecine générale et médecine d'urgence.",
      quickServicesCta: 'Voir nos services',
      quickRdvTitle: 'Demande de rendez-vous',
      quickRdvDesc:
        'Soumettez une demande de créneau pour une consultation non urgente. Notre équipe vous recontactera pour confirmation.',
      quickRdvCta: 'Demander un rendez-vous',
    },
    leCabinet: {
      badge: 'Présentation du cabinet',
      h1: 'Bienvenue au Cabinet Dr Ouzeri',
      subtitle:
        "Situé à Boufarik, dans la wilaya de Blida, le Cabinet d'Urgences Médicales Dr Ouzeri accueille les patients dans un environnement médical sobre, organisé et rassurant.",
      approachTitle: 'Une approche humaine et rigoureuse',
      approachP1:
        "Le cabinet est conçu pour offrir aux patients de Boufarik et des environs un cadre serein, avec une signalétique claire et des espaces adaptés à l'accueil médical.",
      approachP2:
        'Chaque demande est traitée avec attention afin d’orienter le patient vers la consultation appropriée ou vers les informations pratiques nécessaires à sa venue.',
      doctorName: 'Dr Ouzeri',
      doctorSubtitle: "Cabinet d'Urgences Médicales — Boufarik, Blida",
      doctorNote:
        'Informations complémentaires sur le parcours et les qualifications disponibles uniquement après validation directe auprès du praticien.',
      contactBtn: 'Prendre contact',
      examImageAlt: 'Salle de consultation médicale au Cabinet Dr Ouzeri',
      examImageFallback: 'Salle de consultation médicale',
      envTitle: 'Un environnement calme et accueillant',
      envDesc:
        'Des espaces lumineux et entretenus avec soin pour recevoir les patients dans de bonnes conditions.',
      envCta: 'Découvrir nos services',
      receptionImageAlt: "Espace d'accueil lumineux du Cabinet Dr Ouzeri à Boufarik",
      receptionImageFallback: "Espace d'accueil lumineux du cabinet",
    },
    nosServices: {
      badge: "Domaines d'activité",
      h1: 'Nos Services',
      subtitle:
        "Le Cabinet d'Urgences Médicales Dr Ouzeri s'articule autour de deux domaines principaux. Les détails pratiques et modalités d'accueil sont confirmés directement par le cabinet.",
      generalTitle: 'Médecine générale',
      generalDesc:
        'Accueil et consultations de médecine générale pour les besoins courants de santé. Le détail précis des prestations est soumis à validation directe par le cabinet.',
      generalCta: 'Demander un rendez-vous',
      emergencyTitle: "Médecine d'urgence",
      emergencyDesc:
        "Orientation et prise en charge relevant de la médecine d'urgence au sein du cabinet. Le champ exact des interventions est à confirmer auprès de l'équipe médicale.",
      emergencyCta: 'Appeler le cabinet',
      infoTitle: 'Renseignements complémentaires',
      infoDesc:
        'Pour connaître la disponibilité du cabinet ou obtenir une information pratique avant votre déplacement, contactez notre accueil par téléphone au 0669 94 83 09.',
      infoCta: 'Prendre contact',
    },
    prendreContact: {
      badge: 'Coordonnées et accès',
      h1: 'Prendre Contact',
      subtitle:
        "Retrouvez les coordonnées du Cabinet d'Urgences Médicales Dr Ouzeri à Boufarik ou adressez une demande d'information administrative générale.",
      phoneLabel: 'Téléphone',
      phoneDesc: "Appel direct vers l'accueil du cabinet.",
      addressLabel: 'Adresse',
      addressLine1: '83, Rue Si Ben Youcef',
      addressLine2: 'Boufarik, Blida, Algérie.',
      hoursLabel: "Horaires d'ouverture",
      hoursDesc: "Horaires d'ouverture à confirmer directement auprès du cabinet avant tout déplacement.",
      whatsappBtn: 'Contacter via WhatsApp (si disponible)',
      whatsappNote: 'Canal WhatsApp activé uniquement sous réserve de confirmation par le cabinet.',
      mapsTitle: 'Localisation Google Maps',
      mapsAddress: '83, Rue Si Ben Youcef, Boufarik, Blida, Algérie',
      mapsCity: 'Boufarik, Blida',
      mapsOpen: 'Ouvrir dans Maps',
      formTitle: 'Formulaire de contact',
      formSubtitle: "Réservé aux demandes d'informations administratives générales.",
      privacyAlert:
        'Merci de ne communiquer aucune information médicale sensible ou confidentielle via ce formulaire.',
      successTitle: 'Demande envoyée',
      successDesc:
        'Votre message administratif a bien été enregistré. Notre équipe vous répondra dans les meilleurs délais par téléphone.',
      successHomeBtn: "Retour à l'accueil",
      successResetBtn: 'Envoyer un autre message',
      nameLabel: 'Nom complet *',
      namePlaceholder: 'Votre nom et prénom',
      nameError: 'Veuillez indiquer votre nom complet.',
      phoneFieldLabel: 'Numéro de téléphone *',
      phonePlaceholder: '06 XX XX XX XX',
      phoneError: 'Veuillez saisir un numéro de téléphone valide.',
      reasonLabel: 'Motif de contact (demande administrative générale) *',
      reasonPlaceholder: 'Sélectionner un motif',
      reasonOptions: {
        info: "Demande d'information générale",
        horaires: 'Confirmation des horaires et accès',
        administratif: 'Question administrative',
      },
      reasonError: 'Veuillez sélectionner un motif de contact.',
      messageLabel: 'Message *',
      messagePlaceholder: 'Votre question administrative...',
      messageError: 'Veuillez rédiger votre message.',
      submitBtn: 'Envoyer ma demande',
      rdvLink: 'Ou demander un rendez-vous →',
    },
    demandeRdv: {
      badge: 'Consultation non urgente',
      h1: 'Demande de Rendez-vous',
      subtitle:
        "Transmettez vos disponibilités souhaitées pour une consultation programmée. Ce formulaire ne constitue pas un service d'urgence.",
      infoAlert:
        "L'envoi de ce formulaire constitue une demande préalable : votre rendez-vous n'est confirmé qu'après un appel de notre équipe.",
      successTitle: 'Demande enregistrée',
      successLead: 'Votre demande a bien été transmise au Cabinet Dr Ouzeri.',
      successWarning:
        'Attention : ce message ne constitue pas un rendez-vous confirmé tant que le cabinet ne vous a pas recontacté par téléphone.',
      summaryPatient: 'Patient :',
      summaryPhone: 'Téléphone :',
      summaryDate: 'Date souhaitée :',
      summarySlot: 'Créneau :',
      summaryType: 'Type :',
      homeBtn: "Retour à l'accueil",
      newRequestBtn: 'Nouvelle demande',
      nameLabel: 'Nom complet *',
      namePlaceholder: 'Votre nom et prénom',
      nameError: 'Veuillez saisir votre nom complet.',
      phoneLabel: 'Numéro de téléphone *',
      phonePlaceholder: '06 XX XX XX XX',
      phoneError: 'Veuillez saisir un numéro de téléphone valide.',
      dateLabel: 'Date souhaitée *',
      dateError: 'Veuillez choisir une date souhaitée.',
      slotLabel: 'Créneau souhaité *',
      slotPlaceholder: 'Choisir un créneau',
      slotOptions: {
        morning: 'Matin',
        earlyAfternoon: "Début d'après-midi",
        lateAfternoon: "Fin d'après-midi",
      },
      slotError: 'Veuillez sélectionner un créneau souhaité.',
      typeLabel: 'Type de demande *',
      typePlaceholder: 'Sélectionner le type de demande',
      typeOptions: {
        general: 'Consultation de médecine générale',
        admin: 'Renseignement administratif',
      },
      typeError: 'Veuillez préciser le type de demande.',
      submitBtn: 'Envoyer ma demande',
      backHomeLink: "← Retour à l'accueil",
      howTitle: 'Comment ça fonctionne ?',
      step1: 'Vous indiquez vos coordonnées et le créneau qui vous convient.',
      step2: "L'équipe du cabinet vérifie les disponibilités du Dr Ouzeri.",
      step3: 'Nous vous rappelons au numéro indiqué pour confirmer votre passage.',
      directAnswerLabel: "Besoin d'une réponse directe ?",
    },
  },
  ar: {
    routeTitles: {
      accueil: 'الرئيسية — عيادة الطوارئ الطبية د. وزري',
      'le-cabinet': 'العيادة — عيادة الطوارئ الطبية د. وزري',
      'nos-services': 'خدماتنا — عيادة الطوارئ الطبية د. وزري',
      'prendre-contact': 'تواصل معنا — عيادة الطوارئ الطبية د. وزري',
      'demande-rendez-vous': 'طلب موعد — عيادة الطوارئ الطبية د. وزري',
    },
    header: {
      brandTitle: 'د. وزري',
      brandSubtitle: 'طوارئ طبية · بوفاريك',
      mainNavLabel: 'القائمة الرئيسية',
      mobileNavLabel: 'قائمة الهاتف',
      navAccueil: 'الرئيسية',
      navCabinet: 'العيادة',
      navServices: 'خدماتنا',
      navInfos: 'معلومات عملية',
      navContact: 'اتصل بنا',
      navRdv: 'طلب موعد',
      ctaContact: 'اتصل بالعيادة',
      ctaCallShort: 'اتصال',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      languageLabel: 'تغيير اللغة',
    },
    footer: {
      clinicName: 'عيادة الطوارئ الطبية د. وزري',
      addressLine1: '83، شارع سي بن يوسف',
      addressLine2: 'بوفاريك، البليدة، الجزائر',
      quickNavTitle: 'روابط سريعة',
      footerNavLabel: 'روابط أسفل الصفحة',
      contactTitle: 'التواصل',
      facebookLabel: 'صفحة العيادة على فيسبوك',
      copyright: '© 2026 عيادة الطوارئ الطبية د. وزري — بوفاريك، البليدة، الجزائر.',
      linkAccueil: 'الرئيسية',
      linkCabinet: 'العيادة',
      linkServices: 'خدماتنا',
      linkContact: 'تواصل معنا',
      linkRdv: 'طلب موعد',
    },
    emergency: {
      title: 'هل تحتاج إلى مساعدة طبية مستعجلة؟',
      description:
        'لأي حالة تستدعي تدخلاً فورياً، يُرجى الاتصال مباشرة بمصالح الاستعجالات المختصة. النماذج الإلكترونية غير مخصصة للحالات الطبية الطارئة.',
    },
    toast: {
      callTitle: 'اتصال بالعيادة',
      facebookTitle: 'صفحة العيادة على فيسبوك',
      facebookDetail: 'تأكيد الرابط عبر الرقم 0669 94 83 09',
      close: 'إغلاق',
    },
    imageFallback: {
      clinicLabel: 'عيادة الطوارئ الطبية د. وزري — بوفاريك',
    },
    accueil: {
      badge: 'عيادة الطوارئ الطبية · بوفاريك، البليدة',
      h1: 'صحتكم، أولويتنا.',
      subtitle:
        'ترحب بكم عيادة الطوارئ الطبية د. وزري في بوفاريك. اعثروا على كافة المعلومات العملية وتواصلوا مع فريقنا.',
      callBtn: 'الاتصال بالعيادة',
      locateBtn: 'تحديد موقعنا',
      addressShort: '83، شارع سي بن يوسف، بوفاريك',
      heroImageAlt: 'استشارة طبية في عيادة د. وزري ببوفاريك',
      heroImageFallback: 'استشارة طبية في عيادة د. وزري',
      introTitle: 'رعاية طبية قريبة منكم في بوفاريك',
      introDesc:
        'تلتزم عيادة الطوارئ الطبية د. وزري بتوفير استقبال إصغائي، توجيه واضح، ووصول مبسّط إلى المعلومات الأساسية للعيادة.',
      card1Title: 'الإصغاء والاستقبال',
      card1Desc: 'رعاية تتمحور حول المريض، في إطار هادئ ومنظم يحترم خصوصيتكم وسرية معلوماتكم.',
      card2Title: 'توجيه واضح',
      card2Desc: 'اطّلعوا بسهولة على مجالي الطب العام وطب الاستعجالات بالإضافة إلى وسائل التواصل مع العيادة.',
      card3Title: 'حضور محلي',
      card3Desc: 'تقع العيادة في 83، شارع سي بن يوسف ببوفاريك، ولاية البليدة، مع إمكانية الاتصال الهاتفي المباشر.',
      quickServicesTitle: 'اكتشاف خدماتنا',
      quickServicesDesc: 'اطّلعوا على عرض تخصصات العيادة: الطب العام وطب الاستعجالات.',
      quickServicesCta: 'عرض خدماتنا',
      quickRdvTitle: 'طلب موعد',
      quickRdvDesc: 'قدّموا طلب موعد لاستشارة غير مستعجلة. سيتصل بكم فريقنا لتأكيد الموعد.',
      quickRdvCta: 'طلب موعد',
    },
    leCabinet: {
      badge: 'تقديم العيادة',
      h1: 'مرحباً بكم في عيادة د. وزري',
      subtitle:
        'تقع عيادة الطوارئ الطبية د. وزري في بوفاريك، ولاية البليدة، وتستقبل المرضى في بيئة طبية هادئة، منظمة ومطمئنة.',
      approachTitle: 'مقاربة إنسانية ومنهجية دقيقة',
      approachP1:
        'صُمّمت العيادة لتوفر لمرضى بوفاريك والمناطق المجاورة فضاءً هادئاً، مع توجيه واضح ومساحات مهيأة للاستقبال الطبي.',
      approachP2:
        'تُعالج كل طلباتكم بعناية لتوجيه المريض نحو الاستشارة المناسبة أو تزويده بالمعلومات العملية اللازمة لقدومه.',
      doctorName: 'د. وزري',
      doctorSubtitle: 'عيادة الطوارئ الطبية — بوفاريك، البليدة',
      doctorNote:
        'تتوفر المعلومات الإضافية حول المسار المهني والمؤهلات حصرياً بعد التأكيد المباشر لدى الطبيب.',
      contactBtn: 'تواصل معنا',
      examImageAlt: 'قاعة الفحص الطبي في عيادة د. وزري',
      examImageFallback: 'قاعة الفحص الطبي',
      envTitle: 'بيئة هادئة ومرحّبة',
      envDesc: 'فضاءات مضاءة ومعتنى بها بعناية لاستقبال المرضى في أفضل الظروف.',
      envCta: 'اكتشاف خدماتنا',
      receptionImageAlt: 'فضاء الاستقبال المضيء في عيادة د. وزري ببوفاريك',
      receptionImageFallback: 'فضاء الاستقبال المضيء في العيادة',
    },
    nosServices: {
      badge: 'مجالات النشاط',
      h1: 'خدماتنا',
      subtitle:
        'ترتكز عيادة الطوارئ الطبية د. وزري على مجالين رئيسيين. يتم تأكيد التفاصيل العملية وشروط الاستقبال مباشرة من قبل العيادة.',
      generalTitle: 'الطب العام',
      generalDesc:
        'استقبال واستشارات الطب العام لتلبية الاحتياجات الصحية اليومية. يخضع التفصيل الدقيق للخدمات للتأكيد المباشر من طرف العيادة.',
      generalCta: 'طلب موعد',
      emergencyTitle: 'طب الاستعجالات',
      emergencyDesc:
        'توجيه ورعاية طبية في مجال طب الاستعجالات داخل العيادة. يتم تأكيد النطاق الدقيق للتدخلات لدى الفريق الطبي.',
      emergencyCta: 'الاتصال بالعيادة',
      infoTitle: 'معلومات إضافية',
      infoDesc:
        'لمعرفة أوقات توفر العيادة أو الحصول على معلومة عملية قبل تنقلكم، تواصلوا مع الاستقبال هاتفياً على الرقم 0669 94 83 09.',
      infoCta: 'تواصل معنا',
    },
    prendreContact: {
      badge: 'معلومات الاتصال والوصول',
      h1: 'تواصل معنا',
      subtitle:
        'اعثروا على معلومات الاتصال بعيادة الطوارئ الطبية د. وزري في بوفاريك أو أرسلوا طلب استفسار إداري عام.',
      phoneLabel: 'الهاتف',
      phoneDesc: 'اتصال مباشر باستقبال العيادة.',
      addressLabel: 'العنوان',
      addressLine1: '83، شارع سي بن يوسف',
      addressLine2: 'بوفاريك، البليدة، الجزائر.',
      hoursLabel: 'أوقات العمل',
      hoursDesc: 'يُرجى تأكيد أوقات العمل مباشرة لدى العيادة قبل أي تنقل.',
      whatsappBtn: 'التواصل عبر واتساب (إن توفر)',
      whatsappNote: 'يُفعَّل التواصل عبر واتساب فقط بعد التأكيد من قبل العيادة.',
      mapsTitle: 'الموقع على خرائط غوغل',
      mapsAddress: '83، شارع سي بن يوسف، بوفاريك، البليدة، الجزائر',
      mapsCity: 'بوفاريك، البليدة',
      mapsOpen: 'فتح في الخرائط',
      formTitle: 'نموذج الاتصال',
      formSubtitle: 'مخصص لطلبات المعلومات الإدارية العامة.',
      privacyAlert: 'يُرجى عدم إرسال أي معلومات طبية حساسة أو سرية عبر هذا النموذج.',
      successTitle: 'تم إرسال الطلب',
      successDesc:
        'تم تسجيل رسالتكم الإدارية بنجاح. سيتواصل معكم فريقنا هاتفياً في أقرب وقت.',
      successHomeBtn: 'العودة إلى الرئيسية',
      successResetBtn: 'إرسال رسالة أخرى',
      nameLabel: 'الاسم الكامل *',
      namePlaceholder: 'الاسم واللقب',
      nameError: 'يُرجى إدخال اسمكم الكامل.',
      phoneFieldLabel: 'رقم الهاتف *',
      phonePlaceholder: '06 XX XX XX XX',
      phoneError: 'يُرجى إدخال رقم هاتف صحيح.',
      reasonLabel: 'سبب التواصل (استفسار إداري عام) *',
      reasonPlaceholder: 'اختر السبب',
      reasonOptions: {
        info: 'طلب معلومة عامة',
        horaires: 'تأكيد أوقات العمل والوصول',
        administratif: 'استفسار إداري',
      },
      reasonError: 'يُرجى اختيار سبب التواصل.',
      messageLabel: 'الرسالة *',
      messagePlaceholder: 'سؤالكم الإداري...',
      messageError: 'يُرجى كتابة رسالتكم.',
      submitBtn: 'إرسال طلبي',
      rdvLink: 'أو طلب موعد ←',
    },
    demandeRdv: {
      badge: 'استشارة غير مستعجلة',
      h1: 'طلب موعد',
      subtitle: 'أرسلوا الأوقات المناسبة لكم لاستشارة مبرمجة. هذا النموذج لا يمثل خدمة طوارئ.',
      infoAlert:
        'يمثل إرسال هذا النموذج طلباً أولياً فقط: لا يُعتبر موعدكم مؤكداً إلا بعد اتصال هاتفي من فريقنا.',
      successTitle: 'تم تسجيل الطلب',
      successLead: 'تم إرسال طلبكم إلى عيادة د. وزري بنجاح.',
      successWarning:
        'تنبيه: لا يُعد هذا الإشعار موعداً مؤكداً ما لم تتصل بكم العيادة هاتفياً.',
      summaryPatient: 'المريض :',
      summaryPhone: 'الهاتف :',
      summaryDate: 'التاريخ المطلوب :',
      summarySlot: 'الفترة :',
      summaryType: 'النوع :',
      homeBtn: 'العودة إلى الرئيسية',
      newRequestBtn: 'طلب جديد',
      nameLabel: 'الاسم الكامل *',
      namePlaceholder: 'الاسم واللقب',
      nameError: 'يُرجى إدخال اسمكم الكامل.',
      phoneLabel: 'رقم الهاتف *',
      phonePlaceholder: '06 XX XX XX XX',
      phoneError: 'يُرجى إدخال رقم هاتف صحيح.',
      dateLabel: 'التاريخ المطلوب *',
      dateError: 'يُرجى اختيار التاريخ المطلوب.',
      slotLabel: 'الفترة المناسبة *',
      slotPlaceholder: 'اختر الفترة',
      slotOptions: {
        morning: 'الصباح',
        earlyAfternoon: 'بداية بعد الظهر',
        lateAfternoon: 'نهاية بعد الظهر',
      },
      slotError: 'يُرجى اختيار الفترة المناسبة.',
      typeLabel: 'نوع الطلب *',
      typePlaceholder: 'اختر نوع الطلب',
      typeOptions: {
        general: 'استشارة طب عام',
        admin: 'استفسار إداري',
      },
      typeError: 'يُرجى تحديد نوع الطلب.',
      submitBtn: 'إرسال طلبي',
      backHomeLink: 'العودة إلى الرئيسية →',
      howTitle: 'كيف تسير العملية؟',
      step1: 'تقومون بإدخال بياناتكم والفترة التي تناسبكم.',
      step2: 'يتحقق فريق العيادة من توفر مواعيد د. وزري.',
      step3: 'نتصل بكم على الرقم المذكور لتأكيد حضوركم.',
      directAnswerLabel: 'هل تحتاجون إلى رد مباشر؟',
    },
  },
};
