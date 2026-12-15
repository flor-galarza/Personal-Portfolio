import { DATA } from "@/data";

export type Locale = "en" | "de";

const DATA_DE: typeof DATA = {
  ...DATA,
  home: {
    hero: {
      name: DATA.home.hero.name,
      title: "Data Scientist & Full-Stack-Entwicklerin",
      subtitle:
        "Ich verwandle Daten in umsetzbare Erkenntnisse und entwickle skalierbare Webanwendungen.",
    },
  },
  skills: {
    sectionTitle: "Kompetenzen & Fachkenntnisse",
    sectionDescription:
      "Schwerpunkte in Projektkoordination, Daten & Analytics, CI/CD-Automatisierung sowie Full-Stack- und Mobile-Entwicklung für strukturierte, wirkungsvolle Lösungen.",
    overview: [
      { ...DATA.skills.overview[0], name: "Daten & Analytics" },
      { ...DATA.skills.overview[1], name: "Projektmanagement & Agile Methoden" },
      { ...DATA.skills.overview[2], name: "Full-Stack- & Mobile-Entwicklung" },
      { ...DATA.skills.overview[3], name: "CI/CD & Automatisierung" },
    ],
  },
  testimonials: {
    sectionTitle: "Empfehlungen",
    sectionDescription:
      "Rückmeldungen von Professoren und Mentoren zu meiner akademischen Arbeit, Forschung und Teamprojekten",
    items: [
      {
        ...DATA.testimonials.items[0],
        role: "Professor an der UTN-FRRe & Leiter Softwareentwicklung bei Desarrollos NEA",
        content:
          "In der Softwareentwicklung und als Mentorin während des Huawei ICT Competition – bei dem Florencia in Lateinamerika den 1. und beim globalen Finale in China den 2. Platz belegte – überzeugte sie durch analytisches Denken, Teamfähigkeit, Belastbarkeit und Engagement auch unter hohem Druck.",
      },
      {
        ...DATA.testimonials.items[1],
        role: "Nationale Technische Universität (UTN-FRRe)",
        content:
          "Während ihrer Tätigkeit als Forschungsstipendiatin am CInApTIC zu agilen Softwareprozessen sowie bei akademischen Wettbewerben auf hohem Niveau wie dem Huawei ICT Competition zeigte Florencia großes Engagement, Eigeninitiative, Führungsstärke und analytisches Denken.",
      },
    ],
  },
  about: {
    profile: {
      ...DATA.about.profile,
      title: "Studentin der Wirtschaftsinformatik & begeistert von Projekten und Daten",
      description: [
        "Studentin im letzten Studienjahr der Wirtschaftsinformatik an der UTN in Argentinien und DAAD-KOSPIE-Stipendiatin. Derzeit verbringe ich das akademische Jahr 2026/27 an der TU Dresden, nach einem intensiven Deutschkurs am Herder-Institut Leipzig.",
        "Mein Studium fortgeschrittener agiler Methoden, Data Engineering und Systementwicklung sowie Teamprojekte wie Vito und Esnal haben mir eine solide Grundlage in Planung, Koordination und Umsetzung vermittelt.",
        "Als Zweitplatzierte beim globalen Finale des Huawei ICT Competition organisiere ich gerne Teams, arbeite auch unter engen Fristen zuverlässig und bringe mich in Projektmanagement, Datenanalyse und Softwareentwicklung ein.",
      ],
    },
    education: [
      {
        ...DATA.about.education[0],
        title: "Technische Universität Dresden — Austauschsemester (Informatik)",
        description:
          "Austauschsemester an der Fakultät Informatik in Dresden mit Kursen zu Machine Learning, Deep Learning for Vision und Scalable Data Engineering.",
      },
      {
        ...DATA.about.education[1],
        title:
          "Nationale Technische Universität (UTN) — Bachelor Wirtschaftsinformatik",
        description:
          "Studentin im letzten Studiensemester mit Schwerpunkten in Datenanalyse, Software Engineering und Qualität, Systemdesign und -entwicklung, agilen Methoden sowie Informationssystemmanagement.",
      },
      {
        ...DATA.about.education[2],
        title: "UEGP Nr. 19 „Don Bosco“ — Abitur (Naturwissenschaften)",
        description:
          "Abschluss der weiterführenden Schule mit Schwerpunkt Naturwissenschaften in Resistencia, Argentinien.",
      },
    ],
    experience: [
      {
        ...DATA.about.experience[0],
        title: "Freiberufliche Softwareentwicklerin — Esnal (Versicherungsmakler)",
        description:
          "Entwicklung eines Angebots- und Verwaltungssystems zur Automatisierung von Versicherungsangeboten über mehrere Versicherungsportale hinweg. Arbeit im Scrum-Team mit Jira, ClickUp, Astro, React und TypeScript.",
      },
      {
        ...DATA.about.experience[1],
        title:
          "Forschungsstipendiatin — Machine Learning für Adsorptionsdaten (GISTAQ, UTN)",
        description:
          "Anwendung von Machine Learning auf experimentelle Daten eines Adsorptionsreaktors mit Durchfluss, um Durchbruchskurven zur Entfernung von Trinkwasserschadstoffen vorherzusagen – in einem interdisziplinären Team aus Chemie und Informatik.",
      },
      {
        ...DATA.about.experience[2],
        title: "Tutorin — Algorithmen und Datenstrukturen (UTN)",
        description:
          "Unterstützung bei Vorlesungen und Korrekturen sowie Begleitung von Studierenden in Programmiergrundlagen und algorithmischem Problemlösen.",
      },
    ],
    technologies: {
      dataAndAnalytics: {
        ...DATA.about.technologies.dataAndAnalytics,
        description:
          "Ich arbeite mit Python-Datenökosystemen, SQL, ETL-Pipelines, Data Warehousing und BI-Dashboards.",
      },
      softwareAndDevops: {
        ...DATA.about.technologies.softwareAndDevops,
        description:
          "Ich entwickle Web- und Mobile-Anwendungen und automatisiere CI/CD-Workflows mit Git- und Cloud-Tools.",
      },
      projectManagement: {
        ...DATA.about.technologies.projectManagement,
        description:
          "Ich koordiniere agile Sprints, Backlogs, Dokumentation und Qualitätssicherung in Engineering-Teams.",
      },
    },
  },
  projects: {
    sectionTitle: "Ausgewählte Projekte",
    sectionDescription:
      "Eine Auswahl meiner Projekte in den Bereichen Data Engineering, Gesundheit, Webanwendungen und CI/CD-Automatisierung",
    work: [
      {
        ...DATA.projects.work[0],
        title: "Data Warehouse für Versicherungen",
        description:
          "ETL-Pipeline in Python zur Integration von CSV-Versicherungsdaten in ein dimensionales MySQL-Modell mit Metabase-Analysen.",
        category: "Daten & Analytics",
        details:
          "Entwicklung und Optimierung von Komponenten einer Python-ETL-Pipeline, die Versicherungsdaten aus CSV-Dateien einliest, bereinigt und in einem dimensionalen MySQL-Modell organisiert. Ergänzt durch analytische Abfragen und Metabase-Visualisierungen zur Auswertung von Policen und Schadensfällen.",
      },
      {
        ...DATA.projects.work[1],
        title: "Vito — Mobile App zur Gesundheitsüberwachung",
        description:
          "Mobile Gesundheits-App, die Google-Health-Connect-Messwerte in Dashboards, Trends und intelligente Benachrichtigungen integriert.",
        category: "Anwendungen",
        details:
          "Mitarbeit an einer mobilen Anwendung, die Gesundheitsdaten aus Google Health Connect sammelt und in Dashboards, Trends und Benachrichtigungen darstellt. Beitrag zur auf Machine Learning ausgerichteten Datenstruktur und ihrer Synchronisierung mit Supabase-Modellen und -Schema.",
      },
      {
        ...DATA.projects.work[2],
        title: "CI/CD-Workflow-Automatisierung",
        description:
          "Automatisierte Build-Prüfungen, Staging- und Produktiv-Deployments sowie die Synchronisierung von Jira-Aufgabenstatus.",
        category: "DevOps & Automatisierung",
        details:
          "Einrichtung und Verbesserung von CI/CD-Pipelines für Web- und Mobile-Projekte mit Code- und Build-Prüfungen, automatisierten Deployments in Staging und Produktion sowie der Synchronisierung von Jira-Status.",
      },
      {
        ...DATA.projects.work[3],
        title: "Webplattform der Skulpturenbiennale Chaco",
        description:
          "Full-Stack-Plattform für Veranstaltungen, Künstler und Skulpturen mit rollenbasierter Authentifizierung, Galerie und Abstimmung.",
        category: "Webentwicklung",
        details:
          "Full-Stack-Plattform zur Verwaltung von Veranstaltungen, Künstlern und Kunstwerken mit rollenbasierter Authentifizierung sowie Funktionen für Besucher wie Galerie und Abstimmungen. Frontend und API wurden in der Cloud bereitgestellt.",
      },
    ],
  },
  contact: {
    heading:
      "Haben Sie ein Projekt im Sinn? Schreiben Sie mir – gemeinsam entwickeln wir etwas Besonderes.",
    location: DATA.contact.location,
  },
  morphingTexts: {
    about: ["Systeme", "Daten", "Agile Methoden"],
    projects: ["Meine Arbeit", "Pipelines", "Apps", "Automatisierung"],
    contact: ["Gemeinsam", "Ideen", "Umsetzen"],
  },
  navigation: [
    { name: "Startseite", href: "/de", icon: "lucide:home" },
    { name: "Über mich", href: "/de/about", icon: "lucide:user" },
    { name: "Projekte", href: "/de/projects", icon: "lucide:folder-code" },
    { name: "Kontakt", href: "/de/contact", icon: "lucide:send" },
  ],
  footer: {
    ...DATA.footer,
    description:
      "Studentin der Wirtschaftsinformatik und DAAD-KOSPIE-Stipendiatin; offen für Praktika und Zusammenarbeit.",
    services: [
      "Daten & Analytics",
      "Projektkoordination",
      "Full-Stack- & Mobile-Apps",
      "CI/CD-Automatisierung",
    ],
  },
};

export const getData = (locale: Locale) => (locale === "de" ? DATA_DE : DATA);

export const UI_TEXT = {
  en: {
    greeting: "Hi, I'm",
    downloadCv: "Download CV",
    germanCv: "CV Deutsch",
    viewWork: "View Work",
    viewDetails: "View Details",
    skills: "Skills",
    education: "Education",
    experience: "Experience",
    previousTestimonial: "Previous testimonial",
    nextTestimonial: "Next testimonial",
    letter: "Letter",
    imageOf: (current: number, total: number) => `Image ${current} of ${total}`,
    zoomOut: "Zoom out",
    zoomIn: "Zoom in",
    reset: "Reset",
    previousImage: "Previous image",
    nextImage: "Next image",
    viewImage: (index: number) => `View image ${index}`,
    thumbnail: (index: number) => `Thumbnail ${index}`,
    technologiesUsed: "Technologies Used:",
    viewOnGithub: "View on GitHub",
    viewLiveProject: "View Live Project",
    close: "Close",
    name: "Name",
    yourFullName: "Your full name",
    email: "Email",
    subject: "Subject",
    inquiryTopic: "Project type or inquiry topic",
    message: "Message",
    messagePlaceholder:
      "Tell me about your project, timeline, and any specific requirements...",
    sending: "Sending...",
    sendMessage: "Send Message",
    resetForm: "Reset Form",
    sendSuccess: "Message Sent Successfully",
    sendSuccessDescription: "Thank you for your message! I'll get back to you soon.",
    sendFailure: "Failed to Send Message",
    emailConfigurationError:
      "The email service is not configured. Please contact me by email instead.",
    sendErrorFallback: "Failed to send message. Please try again later.",
    sendAnotherMessage: "Send Another Message",
    successHeading: "Message Sent Successfully!",
    successDescription:
      "Thank you for reaching out. I'll get back to you as soon as possible.",
    connect: "Let's Connect",
    services: "Services",
    contact: "Contact",
    allCategories: "All",
    videoTitle: "Introduction Video",
    videoUnavailable: "My introduction video will be available here soon.",
  },
  de: {
    greeting: "Hallo, ich bin",
    downloadCv: "Lebenslauf auf Englisch",
    germanCv: "CV Deutsch",
    viewWork: "Projekte ansehen",
    viewDetails: "Details ansehen",
    skills: "Kompetenzen",
    education: "Ausbildung",
    experience: "Berufserfahrung",
    previousTestimonial: "Vorherige Empfehlung",
    nextTestimonial: "Nächste Empfehlung",
    letter: "Empfehlungsschreiben",
    imageOf: (current: number, total: number) => `Bild ${current} von ${total}`,
    zoomOut: "Verkleinern",
    zoomIn: "Vergrößern",
    reset: "Zurücksetzen",
    previousImage: "Vorheriges Bild",
    nextImage: "Nächstes Bild",
    viewImage: (index: number) => `Bild ${index} ansehen`,
    thumbnail: (index: number) => `Vorschaubild ${index}`,
    technologiesUsed: "Verwendete Technologien:",
    viewOnGithub: "Auf GitHub ansehen",
    viewLiveProject: "Live-Projekt ansehen",
    close: "Schließen",
    name: "Name",
    yourFullName: "Vor- und Nachname",
    email: "E-Mail",
    subject: "Betreff",
    inquiryTopic: "Projekttyp oder Anliegen",
    message: "Nachricht",
    messagePlaceholder:
      "Erzählen Sie mir von Ihrem Projekt, dem Zeitplan und besonderen Anforderungen ...",
    sending: "Wird gesendet ...",
    sendMessage: "Nachricht senden",
    resetForm: "Formular zurücksetzen",
    sendSuccess: "Nachricht erfolgreich gesendet",
    sendSuccessDescription:
      "Vielen Dank für Ihre Nachricht! Ich melde mich bald bei Ihnen.",
    sendFailure: "Nachricht konnte nicht gesendet werden",
    emailConfigurationError:
      "Der E-Mail-Dienst ist nicht eingerichtet. Schreiben Sie mir bitte direkt per E-Mail.",
    sendErrorFallback:
      "Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.",
    sendAnotherMessage: "Weitere Nachricht senden",
    successHeading: "Nachricht erfolgreich gesendet!",
    successDescription:
      "Vielen Dank für Ihre Nachricht. Ich melde mich so bald wie möglich.",
    connect: "Kontakt aufnehmen",
    services: "Leistungen",
    contact: "Kontakt",
    allCategories: "Alle",
    videoTitle: "Vorstellungsvideo",
    videoUnavailable: "Mein Vorstellungsvideo wird hier bald verfügbar sein.",
  },
} as const;

export const getUiText = (locale: Locale) => UI_TEXT[locale];
