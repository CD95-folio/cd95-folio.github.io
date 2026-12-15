import type { BiText, FallbackBrandBookPages, Lang, SiteData } from '../types';

export const SITE: SiteData = {
  email: 'daniele.celestino.1995@gmail.com',
  linkedin: 'https://www.linkedin.com/in/daniele-celestino-665a5a416',
  booking:
    'https://calendar.google.com/calendar/appointments/schedules/AcZssZ1XTg6nj2wSeMH4GbYut74DJLbS-IVPiJMWTLuQHzn0SiN25RP1DY5pji9qJ5_jV1QjRiCswrVT?gv=true',
  bookingShort: 'https://calendar.app.google/MXSQZmf9hXD7bAKeA',
  showNote: true,
  t: {
    skip: ['Vai al contenuto', 'Skip to content'],
    profile: ['Competenze', 'Skills'],
    projects: ['Progetti', 'Projects'],
    contact: ['Contatti', 'Contact'],
    head: [
      'Professionista amministrativo orientato a informatica e processo',
      'Administrative professional focused on IT and process',
    ],
    sub: [
      'Utente esperto di Excel e Office. Contabilità SAP FI-CO e buste paga, disegno tecnico con AutoCAD e Inventor.',
      'Expert Excel and Office user. SAP FI-CO accounting and payroll, technical drawing with AutoCAD and Inventor.',
    ],
    availabilityLine: [
      'Remoto o trasferimento · Italiano, Inglese B2, Francese A2',
      'Remote or relocation · Italian, English B2, French A2',
    ],
    write: ['Scrivimi', 'Email me'],
    book: ['Prenota una call', 'Book a call'],
    areas: ['Competenze', 'Skills'],
    work: ['Progetti online', 'Live projects'],
    visit: ['Visita il sito', 'Visit site'],
    docs: ['Documenti', 'Documents'],
    end: ['Contattami', 'Contact me'],
    msg: ['Scrivimi', 'Send a message'],
    name: ['Nome e cognome', 'Full name'],
    mailf: ['La tua email', 'Your email'],
    subj: ['Oggetto', 'Subject'],
    body: ['Messaggio', 'Message'],
    send: ['Apri email pronta', 'Open email draft'],
    copyEmail: ['Copia email', 'Copy email'],
    copiedShort: ['Copiato!', 'Copied!'],
    copied: [
      'Indirizzo copiato: daniele.celestino.1995@gmail.com',
      'Address copied: daniele.celestino.1995@gmail.com',
    ],
    mailLaunch: [
      'Apertura del client email con testo pronto (così ti resta copia inviata). Se non si apre, scrivimi a daniele.celestino.1995@gmail.com',
      'Opening your email app with the draft ready (so you keep a sent copy). If it does not open, email me at daniele.celestino.1995@gmail.com',
    ],
    pre: [
      'Buongiorno Daniele, ho visto il tuo profilo e vorrei parlarti di ',
      'Hello Daniele, I saw your profile and would like to talk to you about ',
    ],
    facts: [
      'Patente B, automunito. Disponibile da remoto e al trasferimento in Italia o all’estero. Italiano madrelingua, inglese B2 professionale, francese A2.',
      'Category B driving licence, own car. Open to remote work and relocation in Italy or abroad. Native Italian, professional English (B2), basic French (A2).',
    ],
    ai: [
      'La mia foto è modificata con l’intelligenza artificiale a partire da scatti originali. Il sito è nato con l’aiuto di strumenti di intelligenza artificiale, guidati da me, e si basa su informazioni reali.',
      'My photo was edited with artificial intelligence, starting from original shots. This site was built with the help of AI tools, guided by me, and is based on real information.',
    ],
    privacy: [
      'Questo sito non usa cookie né tracciamento; salva solo la lingua scelta nel tuo browser. Google viene caricato solo se apri il calendario, con la sua informativa.',
      'This site uses no cookies or tracking; it only stores your language choice in your browser. Google loads only if you open the calendar, under its own privacy policy.',
    ],
    note: [
      'Prima di prenotare: ogni slot è tempo riservato a te. Prenota solo se hai la certezza di esserci; in caso di imprevisto, annulla il prima possibile dal link nell’email di conferma.',
      'Before you book: each slot is time set aside just for you. Please book only if you’re sure you can make it; if something unexpected comes up, cancel as soon as possible using the link in your confirmation email.',
    ],
    newtab: ['Apri in una nuova scheda', 'Open in a new tab'],
    close: ['Chiudi', 'Close'],
    back: ['Indietro', 'Back'],
    docLoading: ['Caricamento documento…', 'Loading document…'],
    docError: [
      'Anteprima non disponibile in questo momento. Puoi aprire il documento su GitHub.',
      'Preview unavailable right now. You can open the document on GitHub.',
    ],
    docPage: ['Pagina', 'Page'],
    docFeatured: ['Documenti principali', 'Key documents'],
    docArchive: ['Archivio tecnico', 'Technical archive'],
    calHint: [
      'Calendario Google ufficiale (lun–ven 9–18, 1 ora, videocall).',
      'Official Google booking calendar (Mon–Fri 9–18, 1 hour, video call).',
    ],
    calLoading: ['Caricamento calendario Google…', 'Loading Google calendar…'],
    calFallback: [
      'Il calendario incorporato sta impiegando più del previsto o è bloccato dal browser: usa «Apri in una nuova scheda».',
      'The embedded calendar is taking longer than expected or was blocked by your browser: use “Open in a new tab”.',
    ],
  },
  areas: [
    {
      id: 'admin',
      title: ['Amministrazione, Contabilità e Gestionali', 'Administration, Accounting and ERP'],
      items: [
        [
          'Diploma di Ragioniere e Perito Commerciale',
          'High school diploma in Accounting and Commerce',
        ],
        [
          'Contabilità generale e registrazioni in SAP FI-CO',
          'General accounting and postings in SAP FI-CO',
        ],
        [
          'Operatore buste paga e contributi, amministrazione del personale, CAF e Patronato',
          'Payroll and social security operator, HR administration, tax and welfare practices (CAF/Patronato)',
        ],
        [
          'Precisione, organizzazione e cura nel dettaglio con Pacchetto Office e gestionali',
          'Precision, organisation and attention to detail across Office suite and management software',
        ],
      ],
    },
    {
      id: 'software',
      title: ['Software, Progettazione e Tecnica', 'Software, Design and Technical Skills'],
      items: [
        [
          'Microsoft Excel per calcolatori interattivi e flussi operativi; Pacchetto Office (certificato EIPASS 7 Moduli e Standard) e Dattilografia certificata',
          'Microsoft Excel for interactive calculators and operational workflows; Microsoft Office suite (EIPASS 7 Modules and Standard certified) and certified touch typing',
        ],
        [
          'Disegno meccanico 2D e 3D con AutoCAD, Autodesk Inventor e SolidWorks',
          '2D and 3D mechanical drafting with AutoCAD, Autodesk Inventor and SolidWorks',
        ],
        [
          'Microsaldatura elettronica, assemblaggio di controller e arcade stick, manutenzione e riparazione PC',
          'Electronic micro-soldering, controller and arcade stick assembly, PC repair and maintenance',
        ],
      ],
    },
    {
      id: 'comm',
      title: ['Comunicazione, Leadership e Social Media', 'Communication, Leadership and Social Media'],
      items: [
        [
          'Accoglienza, ascolto e supporto clienti in italiano e inglese (TELUS, Sofia): gestione del cliente in difficoltà fino alla piena risoluzione e fidelizzazione',
          'Customer care and onboarding in Italian and English (TELUS, Sofia): supporting customers in difficulty through to full resolution and loyalty',
        ],
        [
          'Leadership e coaching (Team Lead sperimentale): analisi operativa e dei KPI, valorizzazione dei punti di forza e training mirato di potenziamento',
          'Leadership and coaching (trial Team Lead): operational and KPI analysis, leveraging individual strengths and targeted performance training',
        ],
        [
          'Gestione Social Media e Content Creation: calendari editoriali, immagini, video, caroselli, inserzioni e analisi tramite strumenti dedicati',
          'Social Media Management and Content Creation: editorial calendars, visuals, video, carousels, listings and performance analysis through dedicated tools',
        ],
      ],
    },
    {
      id: 'ai',
      title: ['Strumenti AI, Creazioni Digitali e Collaborazioni', 'AI Tools, Digital Creations and Collaborations'],
      items: [
        [
          'Collaborazioni con piattaforme internazionali (RWS, TELUS International): valutazione di modelli AI, data entry strutturato e image labeling con Roboflow',
          'International platform collaborations (RWS, TELUS International): AI model evaluation, structured data entry and image labelling with Roboflow',
        ],
        [
          'Creazione di siti web, immagini e contenuti digitali con strumenti AI guidati da specifiche reali',
          'Creation of websites, imagery and digital content with AI tools guided by real specifications',
        ],
        [
          'Progettazione documentata e guidata nel dettaglio, dall’architettura delle specifiche alla coerenza finale',
          'Documented, detail-driven design workflows, from structured specifications to final consistency',
        ],
      ],
    },
  ],
  projects: [
    {
      id: 'mip',
      name: 'Mani in Pasta',
      url: 'https://cd95-folio.github.io/mani-in-pasta/',
      repo: 'https://github.com/CD95-folio/mani-in-pasta',
      badges: [
        'TypeScript · PWA Offline · Calcolo a ritroso · Export PDF',
        'TypeScript · Offline PWA · Backward Planner · PDF Export',
      ],
      text: [
        'Calcolatore al decimo di grammo, pianificatore a ritroso e guida ai grandi impasti italiani, basata sui disciplinari.',
        'A calculator precise to a tenth of a gram, a backward planner and a guide to the great Italian doughs, based on official specifications.',
      ],
      dir: 'docs-privati/',
      docs: [
        {
          file: '../brand/Mani_in_Pasta_Brand_Book.pdf',
          title: ['Brand book', 'Brand book'],
          format: 'PDF',
          featured: true,
          meta: ['Identità e regole · 38 pagine', 'Identity & rules · 38 pages'],
        },
        {
          file: 'BLUEPRINT_STILE_E_COMPONENTI_UI.md',
          title: ['Stile e componenti UI', 'UI style and components'],
          format: 'MD',
          featured: true,
          meta: ['Specifiche interfaccia', 'Interface specs'],
        },
        {
          file: 'MAPPA_TECNICA_CODICE_MOTORE_TEST_DEPLOY.md',
          title: ['Mappa tecnica', 'Technical map'],
          format: 'MD',
          featured: true,
          meta: ['Architettura, calcoli e deploy', 'Architecture, math & deploy'],
        },
        {
          file: 'GUIDA_GRAFICA_E_ASSET_BRAND.md',
          title: ['Guida grafica e asset', 'Graphics and asset guide'],
          format: 'MD',
          meta: ['Palette, font e SVG', 'Palette, fonts & SVG'],
        },
        {
          file: 'MAPPA_FILE_PESANTI.md',
          title: ['Mappa file pesanti', 'Large file map'],
          format: 'MD',
        },
        {
          file: 'LINGUE_E_TRADUZIONI.md',
          title: ['Lingue e traduzioni', 'Languages and translations'],
          format: 'MD',
        },
        {
          file: 'CHECKLIST_TESTI_E_TRADUZIONI.md',
          title: ['Checklist testi', 'Copy checklist'],
          format: 'MD',
        },
        {
          file: 'DIARIO_E_STATO_DEL_PROGETTO.md',
          title: ['Diario di progetto', 'Project diary'],
          format: 'MD',
        },
        {
          file: 'CHANGELOG_PRIVATO.md',
          title: ['Changelog', 'Changelog'],
          format: 'MD',
        },
        {
          file: 'INTEGRAZIONI_E_FUNZIONALITA_FUTURE.md',
          title: ['Funzioni future', 'Future features'],
          format: 'MD',
        },
      ],
    },
    {
      id: 'wf',
      name: 'Warframe Arsenal',
      url: 'https://cd95-folio.github.io/warframe-arsenal/',
      repo: 'https://github.com/CD95-folio/Warframe-Arsenal',
      badges: [
        'TypeScript · Schede tecniche · Temi scuro/chiaro · Export PDF',
        'TypeScript · Build Sheets · Dark/Light Themes · PDF Export',
      ],
      text: [
        'Schede tecniche chiare e verificate al posto di fogli disordinati e build costose, con tema scuro e chiaro ed esportazione PDF. Progetto fan, non ufficiale.',
        'Clear, verified build sheets instead of messy spreadsheets and costly builds, with dark and light themes and PDF export. Unofficial fan project.',
      ],
      dir: 'private-docs/',
      docs: [
        {
          file: 'WARFRAME_ARSENAL_TECHNICAL_BRAND_BOOK.pdf',
          title: ['Brand book tecnico', 'Technical brand book'],
          format: 'PDF',
          featured: true,
          meta: ['Identità e sistema Mod Card', 'Identity & Mod Card system'],
        },
        {
          file: 'BLUEPRINT_STILE_E_UI.pdf',
          title: ['Stile e UI', 'Style and UI'],
          format: 'PDF',
          featured: true,
          meta: ['Layout, temi e componenti', 'Layout, themes & components'],
        },
        {
          file: 'MAPPA_TECNICA_E_PIPELINE.pdf',
          title: ['Mappa tecnica e pipeline', 'Technical map and pipeline'],
          format: 'PDF',
          featured: true,
          meta: ['Struttura e flusso build', 'Structure & build pipeline'],
        },
        {
          file: 'GUIDA_BRAND_E_ASSET.pdf',
          title: ['Brand e asset', 'Brand and assets'],
          format: 'PDF',
        },
        {
          file: 'MAPPA_FILE_E_CONFINI.pdf',
          title: ['Mappa file e confini', 'File map and boundaries'],
          format: 'PDF',
        },
        {
          file: 'PROTOCOLLO_AI_E_INCIDENTI.pdf',
          title: ['Protocollo AI', 'AI protocol'],
          format: 'PDF',
        },
        {
          file: 'CHECKLIST_QUALITA_E_RILASCIO.pdf',
          title: ['Checklist di rilascio', 'Release checklist'],
          format: 'PDF',
        },
        {
          file: 'DIARIO_STATO_E_DECISIONI.pdf',
          title: ['Diario e decisioni', 'Diary and decisions'],
          format: 'PDF',
        },
        {
          file: 'CHANGELOG.pdf',
          title: ['Changelog', 'Changelog'],
          format: 'PDF',
        },
      ],
    },
  ],
};

export const FALLBACK_BRAND_PAGES: FallbackBrandBookPages = {
  mip: Array.from({ length: 38 }, (_, i) => `assets/bb/mip-${String(i + 1).padStart(2, '0')}.jpg`),
  wf: Array.from({ length: 7 }, (_, i) => `assets/bb/wf-${i + 1}.jpg`),
};

export const tr = (value: BiText, lang: Lang): string => value[lang === 'it' ? 0 : 1];
