import type { SiteStrings } from '../types';

export type ToneStyle = 'colloquial' | 'formal';

/**
 * Cambia questo unico valore per passare tra testo Colloquiale ('colloquial')
 * e Formale ('formal') su tutto il sito.
 */
export const ACTIVE_TONE: ToneStyle = 'colloquial';

export type ToneCopy = Pick<
  SiteStrings,
  | 'write'
  | 'book'
  | 'visit'
  | 'end'
  | 'msg'
  | 'mailf'
  | 'sendSuccess'
  | 'sendError'
  | 'sendTooFast'
  | 'sendPrivacyRequired'
  | 'sendValidationError'
  | 'consentBeforeLink'
  | 'consentAfterLink'
  | 'consentAltPrefix'
  | 'pre'
  | 'note'
  | 'docLeaveMsg'
  | 'extSiteTitle'
  | 'extProjectSiteTitle'
  | 'extProjectSiteMsg'
  | 'extProjectRepoMsg'
  | 'extLinkedinMsg'
  | 'extCalendarMsg'
  | 'calFallback'
  | 'privacySections'
  | 'privacyFootnote'
>;

export const TONE_PACKS: Record<ToneStyle, ToneCopy> = {
  colloquial: {
    write: ['Scrivimi', 'Email me'],
    book: ['Prenota una call', 'Book a call'],
    visit: ['Visita il sito', 'Visit site'],
    end: ['Contattami', 'Contact me'],
    msg: ['Scrivimi', 'Send a message'],
    mailf: ['La tua email', 'Your email'],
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
    consentAfterLink: [
      ' (i dati inseriti saranno usati solo per rispondere alla tua richiesta).',
      ' (your entered details will only be used to reply to your inquiry).',
    ],
    consentAltPrefix: [
      ' In alternativa puoi scrivermi su ',
      ' Alternatively, you can message me on ',
    ],
    pre: [
      'Buongiorno Daniele, ho visto il tuo profilo e ti scrivo per ',
      'Hello Daniele, I saw your profile and am writing to you about ',
    ],
    note: [
      'Prima di prenotare: ogni slot è tempo riservato a te. Prenota solo se hai la certezza di esserci; in caso di imprevisto, annulla il prima possibile dal link nell’email di conferma.',
      'Before you book: each slot is time set aside just for you. Please book only if you’re sure you can make it; if something unexpected comes up, cancel as soon as possible using the link in your confirmation email.',
    ],
    docLeaveMsg: [
      'Stai per lasciare questo sito per aprire «{doc}» su GitHub. Vuoi continuare?',
      'You are about to leave this site to open “{doc}” on GitHub. Do you want to continue?',
    ],
    extSiteTitle: ['Uscita dal sito', 'Leaving this site'],
    extProjectSiteTitle: ['Apertura sito esterno', 'Opening external site'],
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
    extCalendarMsg: [
      'Stai per lasciare questo sito per aprire Google Calendar in una nuova scheda. Vuoi continuare?',
      'You are about to leave this site to open Google Calendar in a new tab. Do you want to continue?',
    ],
    calFallback: [
      'Il calendario incorporato sta impiegando più del previsto o è bloccato dal browser: usa «Apri in una nuova scheda».',
      'The embedded calendar is taking longer than expected or was blocked by your browser: use “Open in a new tab”.',
    ],
    privacySections: [
      {
        heading: ['Titolare e natura del sito', 'Data controller & site purpose'],
        text: [
          'Sito personale informativo di Daniele Celestino. Non vende servizi, non profila gli utenti e non archivia dati personali su database proprietari. Tutti i font (Archivo, Lora) e gli script di interfaccia sono ospitati in locale senza caricamenti da Google Fonts o CDN esterni.',
          'Personal portfolio of Daniele Celestino. It sells no services, performs no user profiling, and stores no personal data on proprietary databases. All fonts (Archivo, Lora) and UI libraries are self-hosted locally without Google Fonts or external CDNs.',
        ],
      },
      {
        heading: ['Hosting e infrastruttura (GitHub Pages)', 'Hosting & infrastructure (GitHub Pages)'],
        text: [
          'Il sito statico è ospitato tramite GitHub Pages (GitHub, Inc.) su dominio github.io. Per esigenze tecniche di rete e sicurezza, GitHub può registrare metadati di connessione (es. indirizzo IP) nei propri log secondo la [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).',
          'This static website is hosted on GitHub Pages (GitHub, Inc.) on its github.io domain. For network operation and security, GitHub may log technical connection metadata (such as IP addresses) under the [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).',
        ],
      },
      {
        heading: ['Modulo «Scrivimi» e protezione email', 'Contact form & email protection'],
        text: [
          'I dati inseriti nel modulo (nome, email, oggetto e messaggio) vengono trasmessi in HTTPS tramite l’API [Web3Forms](https://web3forms.com/) esclusivamente per recapitare e gestire la risposta alla tua richiesta (vedi [Web3Forms Privacy Policy](https://web3forms.com/privacy)). Non è attivo alcun captcha invasivo: la protezione usa campi honeypot e timer anti-fretta lato client, senza salvare la casella di presa visione. L’indirizzo email nel footer è inoltre offuscato lato client contro i bot.',
          'Form details (name, email, subject, and message) are sent over HTTPS through the [Web3Forms](https://web3forms.com/) API solely to deliver and reply to your inquiry (see the [Web3Forms Privacy Policy](https://web3forms.com/privacy)). No intrusive captcha is used: protection relies on honeypot fields and a client-side anti-rush timer, and the consent check is never persisted. The footer email address is also client-obfuscated against scraper bots.',
        ],
      },
      {
        heading: ['Cookie e memoria del browser', 'Cookies & local storage'],
        text: [
          'Questo sito non utilizza cookie di tracciamento, profilazione o analytics. Salva in localStorage la lingua scelta (IT / EN) e, solo se giochi al mini-gioco opzionale nel footer, l’eventuale record personale.',
          'This site uses no tracking, profiling, or analytics cookies. It only stores your chosen language (IT / EN) in localStorage and, only if you play the optional footer mini-game, your local high score.',
        ],
      },
      {
        heading: ['Servizi su richiesta e collegamenti esterni', 'On-demand services & external links'],
        text: [
          'Google Calendar viene caricato solo su tua richiesta quando apri la finestra di prenotazione (secondo la [Google Privacy Policy](https://policies.google.com/privacy)). I collegamenti verso [LinkedIn](https://www.linkedin.com/in/celestinodaniele), GitHub e i siti dei progetti richiedono conferma esplicita prima dell’uscita.',
          'Google Calendar loads only on request when you open the booking dialog (under the [Google Privacy Policy](https://policies.google.com/privacy)). Outbound links to [LinkedIn](https://www.linkedin.com/in/celestinodaniele), GitHub, and project sites require explicit confirmation before leaving.',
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
      'Nota di responsabilità, anti-abuso e GDPR: questo sito integra il servizio esterno [Web3Forms](https://web3forms.com/privacy) e l’hosting [GitHub Pages](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) nei limiti delle rispettive infrastrutture tecniche. Il modulo applica controlli anti-abuso (honeypot non autocompilabile, attesa minima di compilazione e validazione lunghezze); l’eventuale abuso automatizzato o invio di dati non pertinenti resta sotto la responsabilità del mittente. In base al GDPR (Reg. UE 2016/679), puoi richiedere accesso o cancellazione della corrispondenza scrivendo all’indirizzo indicato nel footer.',
      'Responsibility, anti-abuse & GDPR notice: this site integrates [Web3Forms](https://web3forms.com/privacy) and [GitHub Pages](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) within their respective infrastructure limits. The form enforces anti-abuse controls (non-autofillable honeypot, minimum completion delay, and input length limits); automated abuse or unsolicited data remains the sender’s responsibility. Under the GDPR (EU Reg. 2016/679), you may request access to or deletion of email correspondence via the footer address.',
    ],
  },

  formal: {
    write: ['Mi scriva', 'Send a message'],
    book: ['Prenoti una call', 'Schedule a call'],
    visit: ['Visiti il sito', 'Visit website'],
    end: ['Mi contatti', 'Contact'],
    msg: ['Mi scriva', 'Send a message'],
    mailf: ['Il Suo indirizzo email', 'Your email address'],
    sendSuccess: [
      'Messaggio inviato correttamente. La ringrazio per avermi scritto, Le risponderò nel più breve tempo possibile.',
      'Message sent successfully. Thank you for writing; I will respond at the earliest opportunity.',
    ],
    sendError: [
      'Invio automatico non riuscito al momento. Può utilizzare «Copia email» qui accanto oppure contattarmi tramite LinkedIn.',
      'Automatic delivery is currently unavailable. Please use “Copy email” alongside this button or reach out via LinkedIn.',
    ],
    sendTooFast: [
      'La prego di attendere qualche secondo prima di procedere con l’invio (controllo automatico anti-bot).',
      'Please wait a few seconds before submitting (automated anti-bot verification).',
    ],
    sendPrivacyRequired: [
      'La prego di selezionare la casella di presa visione dell’Informativa Privacy prima di procedere.',
      'Please check the Privacy Notice acknowledgement box before proceeding.',
    ],
    sendValidationError: [
      'La prego di compilare tutti i campi richiesti inserendo un indirizzo email valido.',
      'Please complete all required fields with a valid email address.',
    ],
    consentBeforeLink: ['Dichiaro di aver preso visione dell’', 'I confirm that I have read the '],
    consentAfterLink: [
      ' (i dati inseriti saranno trattati esclusivamente per rispondere alla Sua richiesta).',
      ' (the details provided will be used solely to respond to your inquiry).',
    ],
    consentAltPrefix: [
      ' In alternativa può contattarmi su ',
      ' Alternatively, you may contact me via ',
    ],
    pre: [
      'Gentile Daniele Celestino, ho visionato il Suo profilo e Le scrivo per ',
      'Dear Daniele Celestino, I have reviewed your profile and am writing regarding ',
    ],
    note: [
      'Prima di prenotare: ogni fascia oraria è riservata esclusivamente al Suo colloquio. La prego di prenotare solo se ha la certezza di poter partecipare; in caso di imprevisto, La prego di annullare quanto prima tramite il link nell’email di conferma.',
      'Before scheduling: each time slot is reserved exclusively for your appointment. Please book only if you are certain of your availability; should an unexpected conflict arise, kindly cancel at your earliest convenience via the link in your confirmation email.',
    ],
    docLeaveMsg: [
      'Sta per lasciare questo sito per aprire «{doc}» su GitHub. Desidera continuare?',
      'You are about to leave this website to open “{doc}” on GitHub. Would you like to proceed?',
    ],
    extSiteTitle: ['Uscita dal sito', 'Leaving this website'],
    extProjectSiteTitle: ['Apertura sito esterno', 'Opening external website'],
    extProjectSiteMsg: [
      'Sta per lasciare questo sito per visitare «{name}» su {host}. Desidera continuare?',
      'You are about to leave this website to visit “{name}” at {host}. Would you like to proceed?',
    ],
    extProjectRepoMsg: [
      'Sta per lasciare questo sito per aprire il repository di «{name}» su GitHub. Desidera continuare?',
      'You are about to leave this website to open the “{name}” repository on GitHub. Would you like to proceed?',
    ],
    extLinkedinMsg: [
      'Sta per lasciare questo sito per aprire il profilo LinkedIn. Desidera continuare?',
      'You are about to leave this website to open the LinkedIn profile. Would you like to proceed?',
    ],
    extCalendarMsg: [
      'Sta per lasciare questo sito per aprire Google Calendar in una nuova scheda. Desidera continuare?',
      'You are about to leave this website to open Google Calendar in a new tab. Would you like to proceed?',
    ],
    calFallback: [
      'Il calendario incorporato sta impiegando più del previsto oppure è bloccato dal browser: La prego di utilizzare «Apri in una nuova scheda».',
      'The embedded calendar is taking longer than expected or has been blocked by your browser: please use “Open in a new tab”.',
    ],
    privacySections: [
      {
        heading: ['Titolare e natura del sito', 'Data controller & site purpose'],
        text: [
          'Sito personale informativo di Daniele Celestino. Non vende servizi, non profila gli utenti e non archivia dati personali su database proprietari. Tutti i font (Archivo, Lora) e gli script di interfaccia sono ospitati in locale senza caricamenti da Google Fonts o CDN esterni.',
          'Personal portfolio of Daniele Celestino. It sells no services, performs no user profiling, and stores no personal data on proprietary databases. All fonts (Archivo, Lora) and UI libraries are self-hosted locally without Google Fonts or external CDNs.',
        ],
      },
      {
        heading: ['Hosting e infrastruttura (GitHub Pages)', 'Hosting & infrastructure (GitHub Pages)'],
        text: [
          'Il sito statico è ospitato tramite GitHub Pages (GitHub, Inc.) su dominio github.io. Per esigenze tecniche di rete e sicurezza, GitHub può registrare metadati di connessione (es. indirizzo IP) nei propri log secondo la [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).',
          'This static website is hosted on GitHub Pages (GitHub, Inc.) on its github.io domain. For network operation and security, GitHub may log technical connection metadata (such as IP addresses) under the [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).',
        ],
      },
      {
        heading: ['Modulo «Mi scriva» e protezione email', 'Contact form & email protection'],
        text: [
          'I dati inseriti nel modulo (nome, email, oggetto e messaggio) vengono trasmessi in HTTPS tramite l’API [Web3Forms](https://web3forms.com/) esclusivamente per recapitare e gestire la risposta alla Sua richiesta (vedi [Web3Forms Privacy Policy](https://web3forms.com/privacy)). Non è attivo alcun captcha invasivo: la protezione usa campi honeypot e timer anti-fretta lato client, senza salvare la casella di presa visione. L’indirizzo email nel footer è inoltre offuscato lato client contro i bot.',
          'Form details (name, email, subject, and message) are transmitted over HTTPS through the [Web3Forms](https://web3forms.com/) API solely to deliver and reply to your inquiry (see the [Web3Forms Privacy Policy](https://web3forms.com/privacy)). No intrusive captcha is used: protection relies on honeypot fields and a client-side anti-rush timer, and the consent check is never persisted. The footer email address is also client-obfuscated against scraper bots.',
        ],
      },
      {
        heading: ['Cookie e memoria del browser', 'Cookies & local storage'],
        text: [
          'Questo sito non utilizza cookie di tracciamento, profilazione o analytics. Salva in localStorage la lingua scelta (IT / EN) e, esclusivamente qualora utilizzi il mini-gioco opzionale nel footer, l’eventuale punteggio migliore.',
          'This site uses no tracking, profiling, or analytics cookies. It only stores your chosen language (IT / EN) in localStorage and, solely if you play the optional footer mini-game, your local high score.',
        ],
      },
      {
        heading: ['Servizi su richiesta e collegamenti esterni', 'On-demand services & external links'],
        text: [
          'Google Calendar viene caricato solo su richiesta quando viene aperta la finestra di prenotazione (secondo la [Google Privacy Policy](https://policies.google.com/privacy)). I collegamenti verso [LinkedIn](https://www.linkedin.com/in/celestinodaniele), GitHub e i siti dei progetti richiedono conferma esplicita prima dell’uscita.',
          'Google Calendar loads only on request when the booking dialog is opened (under the [Google Privacy Policy](https://policies.google.com/privacy)). Outbound links to [LinkedIn](https://www.linkedin.com/in/celestinodaniele), GitHub, and project sites require explicit confirmation before leaving.',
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
      'Nota di responsabilità, anti-abuso e GDPR: questo sito integra il servizio esterno [Web3Forms](https://web3forms.com/privacy) e l’hosting [GitHub Pages](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) nei limiti delle rispettive infrastrutture tecniche. Il modulo applica controlli anti-abuso (honeypot non autocompilabile, attesa minima di compilazione e validazione lunghezze); l’eventuale abuso automatizzato o invio di dati non pertinenti resta sotto la responsabilità del mittente. In base al GDPR (Reg. UE 2016/679), potrà richiedere l’accesso o la cancellazione della corrispondenza scrivendo all’indirizzo indicato nel footer.',
      'Responsibility, anti-abuse & GDPR notice: this site integrates [Web3Forms](https://web3forms.com/privacy) and [GitHub Pages](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) within their respective infrastructure limits. The form enforces anti-abuse controls (non-autofillable honeypot, minimum completion delay, and input length limits); automated abuse or unsolicited data remains the sender’s responsibility. Under the GDPR (EU Reg. 2016/679), you may request access to or deletion of email correspondence via the footer address.',
    ],
  },
};
