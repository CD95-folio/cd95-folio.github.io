import type { BiText, Lang, SiteData } from '../types';

export const SITE: SiteData = {
  linkedin: 'https://www.linkedin.com/in/daniele-celestino-665a5a416',
  booking:
    'https://calendar.google.com/calendar/appointments/schedules/AcZssZ1XTg6nj2wSeMH4GbYut74DJLbS-IVPiJMWTLuQHzn0SiN25RP1DY5pji9qJ5_jV1QjRiCswrVT?gv=true',
  bookingShort: 'https://calendar.app.google/MXSQZmf9hXD7bAKeA',
  web3formsKey: '12e83677-2bc6-4a80-bc2b-2db4a21e8dc4',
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
    work: ['Progetti Online', 'Online Projects'],
    visit: ['Visita il sito', 'Visit site'],
    docs: ['Documenti', 'Documents'],
    end: ['Contattami', 'Contact me'],
    msg: ['Scrivimi', 'Send a message'],
    name: ['Nome e cognome', 'Full name'],
    mailf: ['La tua email', 'Your email'],
    subj: ['Oggetto', 'Subject'],
    body: ['Messaggio', 'Message'],
    send: ['Invia messaggio', 'Send message'],
    sending: ['Invio in corso…', 'Sending…'],
    sendSuccess: [
      'Messaggio inviato correttamente! Grazie per avermi scritto, ti risponderò il prima possibile.',
      'Message sent successfully! Thank you for writing, I will get back to you as soon as possible.',
    ],
    sendError: [
      'Invio automatico non riuscito al momento. Puoi usare «Copia email» qui accanto o contattarmi su LinkedIn.',
      'Automatic delivery failed right now. You can use “Copy email” next to this button or contact me on LinkedIn.',
    ],
    sendTooFast: [
      'Attendi qualche secondo prima di inviare (controllo anti-bot automatico).',
      'Please wait a few seconds before sending (automatic anti-bot check).',
    ],
    sendPrivacyRequired: [
      'Spunta la casella di presa visione dell’Informativa Privacy prima di inviare.',
      'Please tick the Privacy Notice box before sending.',
    ],
    sendValidationError: [
      'Compila tutti i campi richiesti con un indirizzo email valido.',
      'Please fill in all required fields with a valid email address.',
    ],
    consentBeforeLink: ['Ho preso visione dell’', 'I have read the '],
    consentLink: ['Informativa Privacy', 'Privacy Notice'],
    consentAfterLink: [
      ' (i dati inseriti saranno usati solo per rispondere alla tua richiesta).',
      ' (your entered details will only be used to reply to your inquiry).',
    ],
    consentAltPrefix: [
      ' In alternativa puoi scrivermi su ',
      ' Alternatively, you can message me on ',
    ],
    copyEmail: ['Copia email', 'Copy email'],
    copiedShort: ['Copiato!', 'Copied!'],
    copied: [
      'Indirizzo copiato: {email}',
      'Address copied: {email}',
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
    note: [
      'Prima di prenotare: ogni slot è tempo riservato a te. Prenota solo se hai la certezza di esserci; in caso di imprevisto, annulla il prima possibile dal link nell’email di conferma.',
      'Before you book: each slot is time set aside just for you. Please book only if you’re sure you can make it; if something unexpected comes up, cancel as soon as possible using the link in your confirmation email.',
    ],
    newtab: ['Apri in una nuova scheda', 'Open in a new tab'],
    close: ['Chiudi', 'Close'],
    docLeaveTitle: ['Apertura documento su GitHub', 'Opening document on GitHub'],
    docLeaveMsg: [
      'Stai per lasciare questo sito per aprire «{doc}» su GitHub. Vuoi continuare?',
      'You are about to leave this site to open “{doc}” on GitHub. Do you want to continue?',
    ],
    docLeaveGo: ['Continua su GitHub', 'Open on GitHub'],
    extSiteTitle: ['Uscita dal sito', 'Leaving this site'],
    extProjectSiteTitle: ['Apertura sito esterno', 'Opening external site'],
    extProjectRepoTitle: ['Apertura repository su GitHub', 'Opening repository on GitHub'],
    extProjectSiteMsg: [
      'Stai per lasciare questo sito per visitare «{name}» su {host}. Vuoi continuare?',
      'You are about to leave this site to visit “{name}” at {host}. Do you want to continue?',
    ],
    extProjectRepoMsg: [
      'Stai per lasciare questo sito per aprire il repository di «{name}» su GitHub. Vuoi continuare?',
      'You are about to leave this site to open the “{name}” repository on GitHub. Do you want to continue?',
    ],
    extLinkedinMsg: [
      'Stai per lasciare questo sito per aprire il profilo LinkedIn. Vuoi continuare?',
      'You are about to leave this site to open the LinkedIn profile. Do you want to continue?',
    ],
    extLinkedinGo: ['Continua su LinkedIn', 'Open LinkedIn'],
    extCalendarMsg: [
      'Stai per lasciare questo sito per aprire Google Calendar in una nuova scheda. Vuoi continuare?',
      'You are about to leave this site to open Google Calendar in a new tab. Do you want to continue?',
    ],
    extCalendarGo: ['Continua su Google Calendar', 'Open Google Calendar'],
    cancel: ['Annulla', 'Cancel'],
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
    privacyBtn: ['Privacy e informativa', 'Privacy & Notice'],
    privacyTitle: ['Informativa Privacy', 'Privacy Notice'],
    privacySections: [
      {
        heading: ['Titolare e natura del sito', 'Data controller & site purpose'],
        text: [
          'Sito personale informativo di Daniele Celestino. Non vende servizi, non profila gli utenti e non archivia dati personali su database proprietari.',
          'Personal portfolio of Daniele Celestino. It sells no services, performs no user profiling, and stores no personal data on proprietary databases.',
        ],
      },
      {
        heading: ['Hosting e infrastruttura (GitHub Pages)', 'Hosting & infrastructure (GitHub Pages)'],
        text: [
          'Il sito statico è ospitato tramite GitHub Pages (GitHub, Inc.) sfruttando il dominio gratuito github.io. Per esigenze di sicurezza e funzionamento della rete, GitHub può registrare dati tecnici di connessione (es. indirizzo IP) nei propri log secondo la GitHub Privacy Statement.',
          'This static website is hosted on GitHub Pages (GitHub, Inc.) using its free github.io domain. For network operation and security, GitHub may log technical connection metadata (such as IP addresses) under the GitHub Privacy Statement.',
        ],
      },
      {
        heading: ['Modulo «Scrivimi» e protezione email', 'Contact form & email protection'],
        text: [
          'I dati inseriti nel modulo (nome, email, oggetto e messaggio) vengono trasmessi in HTTPS tramite l’API gratuita Web3Forms esclusivamente per recapitare e gestire la risposta alla tua richiesta. Non è attivo alcun captcha invasivo: la protezione si basa su campi trappola honeypot e timer anti-fretta lato client. La casella di presa visione non viene salvata né mantenuta al ricaricamento della pagina. L’indirizzo email nel footer è inoltre protetto lato client con offuscamento contro i bot.',
          'Form details (name, email, subject, and message) are sent over HTTPS through the free Web3Forms API solely to deliver and reply to your inquiry. No intrusive captcha is used: protection relies on honeypot traps and a client-side anti-rush delay. The privacy acknowledgement box is never saved or persisted across page reloads. The footer email address is also client-obfuscated against scraper bots.',
        ],
      },
      {
        heading: ['Cookie e memoria del browser', 'Cookies & local storage'],
        text: [
          'Questo sito non utilizza cookie di tracciamento, profilazione o analytics. Salva unicamente la lingua scelta (IT / EN) nel localStorage del tuo browser.',
          'This site uses no tracking, profiling, or analytics cookies. It only stores your chosen language (IT / EN) in your browser localStorage.',
        ],
      },
      {
        heading: ['Servizi e collegamenti esterni', 'Third-party services & external links'],
        text: [
          'Google Calendar viene caricato solo quando apri la finestra di prenotazione. I collegamenti esterni (LinkedIn, GitHub e siti dei progetti) richiedono conferma esplicita prima dell’uscita e seguono le rispettive informative.',
          'Google Calendar loads only when you open the booking dialog. External links (LinkedIn, GitHub, and project sites) require explicit confirmation before leaving and follow their own privacy policies.',
        ],
      },
      {
        heading: ['Trasparenza AI e contenuti', 'AI transparency'],
        text: [
          'La foto profilo è stata ritoccata con strumenti AI a partire da scatti originali. Il sito è realizzato con supporto AI guidato direttamente su dati reali.',
          'The portrait photo was edited with AI starting from original shots. This website was built with AI tools directly guided on factual information.',
        ],
      },
    ],
    privacyFootnote: [
      'Nota di responsabilità, anti-abuso e GDPR: questo sito integra il servizio esterno Web3Forms (piano gratuito) e l’hosting GitHub Pages nei limiti delle rispettive infrastrutture tecniche. Il modulo applica controlli anti-abuso (honeypot non autocompilabile, attesa minima di compilazione e validazione lunghezze); l’eventuale abuso automatizzato o invio di dati non pertinenti resta sotto la responsabilità del mittente. In base al GDPR (Reg. UE 2016/679), puoi richiedere accesso o cancellazione della corrispondenza scrivendo all’indirizzo indicato nel footer.',
      'Responsibility, anti-abuse & GDPR notice: this site integrates Web3Forms (free tier) and GitHub Pages within their respective infrastructure limits. The form enforces anti-abuse controls (non-autofillable honeypot, minimum completion delay, and input length limits); automated abuse or unsolicited data remains the sender’s responsibility. Under the GDPR (EU Reg. 2016/679), you may request access to or deletion of email correspondence via the footer address.',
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
          'Operatore buste paga e contributi, amministrazione del personale',
          'Payroll and social security operator, HR administration',
        ],
        [
          'Precisione, organizzazione e cura nel dettaglio con Pacchetto Office e gestionali',
          'Precision, organisation and attention to detail across Office suite and management software',
        ],
        [
          'In corso: formazione per CAF e Patronato',
          'In progress: CAF and Patronato training',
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

export const tr = (value: BiText, lang: Lang): string => value[lang === 'it' ? 0 : 1];
