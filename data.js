// Tutti i testi e i link. Ogni testo è [italiano, inglese].
window.SITE={
email:'daniele.celestino.95@gmail.com',
linkedin:'https://www.linkedin.com/in/daniele-celestino-665a5a416',
booking:'https://calendar.google.com/calendar/appointments/schedules/AcZssZ1XTg6nj2wSeMH4GbYut74DJLbS-IVPiJMWTLuQHzn0SiN25RP1DY5pji9qJ5_jV1QjRiCswrVT?gv=true',
bookingShort:'https://calendar.app.google/MXSQZmf9hXD7bAKeA',
showNote:true,
endpoint:'', // URL /exec dello script Google (vedi docs-privati/MAPPA_TECNICA_E_PIPELINE.md)
 // false se Google mostra già la nota dentro il calendario
t:{
 profile:['Competenze','Skills'],projects:['Progetti','Projects'],contact:['Contatti','Contact'],
 head:['Professionista amministrativo orientato a informatica e processo','Administrative professional focused on IT and process'],
 sub:['Utente esperto di Excel e Office. Contabilità SAP FI-CO e buste paga, disegno tecnico con AutoCAD e Inventor.','Expert Excel and Office user. SAP FI-CO accounting and payroll, technical drawing with AutoCAD and Inventor.'],
 write:['Scrivimi','Email me'],book:['Prenota una call','Book a call'],
 areas:['Competenze','Skills'],
 work:['Progetti online','Live projects'],visit:['Visita il sito','Visit site'],docs:['Documenti','Documents'],
 end:['Contattami','Contact me'],
 msg:['Scrivimi','Send a message'],name:['Nome e cognome','Full name'],mailf:['La tua email','Your email'],subj:['Oggetto','Subject'],body:['Messaggio','Message'],send:['Invia','Send'],confirm:['Conferma appuntamento','Confirm booking'],
 pre:['Buongiorno Daniele, ho visto il tuo profilo e vorrei parlarti di ','Hello Daniele, I saw your profile and would like to talk to you about '],
 sending:['Invio in corso…','Sending…'],sent:['Inviato. Grazie!','Sent. Thank you!'],fail:['Invio non riuscito. Scrivimi a daniele.celestino.95@gmail.com','Sending failed. Email me at daniele.celestino.95@gmail.com'],off:['Invio dal sito non ancora attivo. Scrivimi a daniele.celestino.95@gmail.com','Sending from the site is not active yet. Email me at daniele.celestino.95@gmail.com'],slots:['Scegli giorno e ora','Pick a day and time'],
 facts:['Patente B, automunito. Disponibile da remoto e al trasferimento in Italia o all’estero. Italiano madrelingua, inglese B2 professionale, francese A2.','Category B driving licence, own car. Open to remote work and relocation in Italy or abroad. Native Italian, professional English (B2), basic French (A2).'],
 ai:['La mia foto è modificata con l’intelligenza artificiale a partire da scatti originali. Il sito è nato con l’aiuto di strumenti di intelligenza artificiale, guidati da me, e si basa su informazioni reali.','My photo was edited with artificial intelligence, starting from original shots. This site was built with the help of AI tools, guided by me, and is based on real information.'],
 privacy:['Questo sito non usa cookie né tracciamento; salva solo la lingua scelta nel tuo browser. Google viene caricato solo se apri il calendario, con la sua informativa.','This site uses no cookies or tracking; it only stores your language choice in your browser. Google loads only if you open the calendar, under its own privacy policy.'],
 note:['Prima di prenotare: ogni slot è tempo riservato a te. Prenota solo se hai la certezza di esserci; in caso di imprevisto, annulla il prima possibile dal link nell’email di conferma.','Before you book: each slot is time set aside just for you. Please book only if you’re sure you can make it; if something unexpected comes up, cancel as soon as possible using the link in your confirmation email.'],
 newtab:['Apri in una nuova scheda','Open in a new tab'],close:['Chiudi','Close']
},
areas:[
 {title:['Software e gestionali','Software'],items:[
  ['Microsoft Excel, utente esperto: paghe, contributi, contabilità e fogli di calcolo interattivi, come calcolatori di busta paga','Microsoft Excel, expert user: payroll, contributions, accounting and interactive spreadsheets such as payslip calculators'],
  ['Pacchetto Microsoft Office, utente esperto, certificato EIPASS 7 Moduli e Standard','Microsoft Office suite, expert user, EIPASS 7 Modules and Standard certified'],
  ['SAP, moduli FI e CO','SAP FI and CO modules'],['AutoCAD, Autodesk Inventor e SolidWorks','AutoCAD, Autodesk Inventor and SolidWorks'],
  ['Roboflow, Postiz e strumenti di gestione dei social media','Roboflow, Postiz and social media management tools']]},
 {title:['Amministrazione e contabilità','Administration and accounting'],items:[
  ['Contabilità generale e prima nota','General ledger and journal entries'],['Buste paga, contributi e amministrazione del personale','Payroll, contributions and personnel administration'],['Diploma di Ragioniere e Perito Commerciale; corso CAF e Patronato in corso','Accounting diploma; tax and welfare assistance course in progress']]},
 {title:['Collaborazioni','Collaborations'],items:[['RWS: valutazione di modelli AI','RWS: AI model evaluation'],['TELUS International: data entry e image labeling con Roboflow','TELUS International: data entry and image labelling with Roboflow']]},
 {title:['Supporto Digitale & AI','Digital Support & AI'],items:[
  ['Data entry, image labeling e valutazione di modelli AI','Data entry, image labelling and AI model evaluation'],['Calendario editoriale, immagini, video, caroselli e inserzioni','Editorial calendar, images, video, carousels and listings'],['Redazione di manuali e brand book; creazione di siti web','Manuals and brand books; website creation'],['Supporto clienti in italiano e inglese: TELUS a Sofia, fino a Team Lead sperimentale','Customer support in Italian and English: TELUS in Sofia, up to trial Team Lead']]},
 {title:['Abilità manuali e tecniche','Manual and technical skills'],items:[['Microsaldatura di componenti elettronici','Micro-soldering of electronic components'],['Assemblaggio di controller e arcade stick','Controller and arcade stick assembly'],['Riparazione e manutenzione di PC','PC repair and maintenance'],['Disegno meccanico 2D e 3D','2D and 3D mechanical drawing']]},
 {title:['Disponibilità e lingue','Availability and languages'],items:[['Patente B, automunito','Category B driving licence, own car'],['Lavoro da remoto e trasferimento in Italia o all’estero','Remote work and relocation in Italy or abroad'],['Italiano madrelingua, inglese B2, francese A2','Native Italian, English B2, French A2']]}
],
projects:[
 {id:'mip',name:'Mani in Pasta',url:'https://cd95-folio.github.io/mani-in-pasta/',repo:'https://github.com/CD95-folio/mani-in-pasta',
  text:['Calcolatore al decimo di grammo, pianificatore a ritroso e guida ai grandi impasti italiani, basata sui disciplinari.','A calculator precise to a tenth of a gram, a backward planner and a guide to the great Italian doughs, based on official specifications.'],
  dir:'docs-privati/',docs:[['../brand/Mani_in_Pasta_Brand_Book.pdf','Brand book','Brand book'],['BLUEPRINT_STILE_E_COMPONENTI_UI.md','Stile e componenti UI','UI style and components'],['GUIDA_GRAFICA_E_ASSET_BRAND.md','Guida grafica e asset','Graphics and asset guide'],['MAPPA_TECNICA_CODICE_MOTORE_TEST_DEPLOY.md','Mappa tecnica','Technical map'],['MAPPA_FILE_PESANTI.md','Mappa file pesanti','Large file map'],['LINGUE_E_TRADUZIONI.md','Lingue e traduzioni','Languages and translations'],['CHECKLIST_TESTI_E_TRADUZIONI.md','Checklist testi','Copy checklist'],['DIARIO_E_STATO_DEL_PROGETTO.md','Diario di progetto','Project diary'],['CHANGELOG_PRIVATO.md','Changelog','Changelog'],['INTEGRAZIONI_E_FUNZIONALITA_FUTURE.md','Funzioni future','Future features']]},
 {id:'wf',name:'Warframe Arsenal',url:'https://cd95-folio.github.io/warframe-arsenal/',repo:'https://github.com/CD95-folio/Warframe-Arsenal',
  text:['Schede tecniche chiare e verificate al posto di fogli disordinati e build costose, con tema scuro e chiaro ed esportazione PDF. Progetto fan, non ufficiale.','Clear, verified build sheets instead of messy spreadsheets and costly builds, with dark and light themes and PDF export. Unofficial fan project.'],
  dir:'private-docs/',docs:['WARFRAME_ARSENAL_TECHNICAL_BRAND_BOOK|Brand book tecnico|Technical brand book','BLUEPRINT_STILE_E_UI|Stile e UI|Style and UI','GUIDA_BRAND_E_ASSET|Brand e asset|Brand and assets','MAPPA_TECNICA_E_PIPELINE|Mappa tecnica e pipeline|Technical map and pipeline','MAPPA_FILE_E_CONFINI|Mappa file e confini|File map and boundaries','PROTOCOLLO_AI_E_INCIDENTI|Protocollo AI|AI protocol','CHECKLIST_QUALITA_E_RILASCIO|Checklist di rilascio|Release checklist','DIARIO_STATO_E_DECISIONI|Diario e decisioni|Diary and decisions','CHANGELOG|Changelog|Changelog'].map(s=>{const [f,i,e]=s.split('|');return[f+'.pdf',i,e]})}
]};
