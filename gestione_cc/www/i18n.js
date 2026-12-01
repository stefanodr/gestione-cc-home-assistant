(() => {
  'use strict';

  const storageKey = 'gestione-cc-language';
  const english = {
    'conto personale': 'Personal account', 'AREA PERSONALE': 'PERSONAL AREA', 'Finanze personali': 'Personal finance',
    'Panoramica': 'Overview', 'Movimenti': 'Transactions', 'Ricerca avanzata': 'Advanced search', 'Archivio documenti': 'Document archive',
    'Previsioni': 'Forecast', 'Report': 'Reports', 'Piano dei conti': 'Chart of accounts', 'Regole apprese': 'Learned rules',
    'Impostazioni': 'Settings', 'Guida all’utilizzo': 'User guide', 'Archivio centralizzato': 'Central archive',
    'server domestico · accesso autenticato': 'Home server · authenticated access', 'MANUALE OPERATIVO': 'USER GUIDE',
    'Nascondi importi per privacy': 'Hide amounts for privacy', 'Nascondi importi': 'Hide amounts', 'Tema': 'Appearance', 'Lingua': 'Language', 'Lingua del programma': 'Application language',
    'Tema scuro': 'Dark theme', 'Tema chiaro': 'Light theme', 'Valuta conto': 'Account currency', 'Valuta del conto': 'Account currency',
    'La valuta si sceglie quando si crea il conto e non può essere modificata. Se è sbagliata, elimina il conto solo se non ha movimenti e ricrealo con la valuta corretta.': 'The currency is selected when the account is created and cannot be changed. If it is incorrect, delete the account only if it has no transactions, then recreate it with the correct currency.',
    'La valuta di un conto esistente non può essere modificata. Se è stata scelta per errore, elimina il conto solo se non ha movimenti e ricrealo con la valuta corretta.': 'The currency of an existing account cannot be changed. If it was selected by mistake, delete the account only if it has no transactions, then recreate it with the correct currency.',
    'Impossibile eliminare il conto: contiene movimenti registrati. Riassegna i movimenti senza cancellarli e riprova.': 'The account cannot be deleted because it has recorded transactions. Reassign the transactions without deleting them, then try again.',
    'Consultazione personale': 'Personal account overview',
    'Caricamento dati…': 'Loading data…', 'PERIODO DI ANALISI': 'ANALYSIS PERIOD',
    'Saldo conto selezionato': 'Selected account balance', 'Saldo ricostruito dai movimenti': 'Balance reconstructed from transactions',
    'Tutti i conti': 'All accounts', 'Nel periodo': 'For the period', 'RISULTATO': 'RESULT',
    'ULTIMI INSERIMENTI': 'RECENT TRANSACTIONS', 'Movimenti recenti': 'Recent transactions',
    'DISTRIBUZIONE': 'DISTRIBUTION', 'Spese per categoria': 'Expenses by category',
    'Uscite economiche del periodo selezionato': 'Economic expenses for the selected period',
    'CONFRONTO': 'COMPARISON', 'Rispetto ai periodi precedenti': 'Compared with previous periods',
    'REGISTRO': 'TRANSACTIONS', 'Consultazione dei movimenti del periodo': 'View transactions for the selected period',
    'ANALISI VISIVA': 'VISUAL ANALYSIS', 'Grafici': 'Charts',
    'Flussi mensili, saldo netto e ripartizione per categoria': 'Monthly cash flow, net balance and category breakdown',
    'ENTRATE E USCITE': 'INCOME AND EXPENSES', 'Andamento mensile': 'Monthly trend',
    'RISULTATO MENSILE': 'MONTHLY RESULT', 'Andamento del saldo netto': 'Net balance trend',
    'USCITE': 'EXPENSES', 'ENTRATE': 'INCOME', 'Entrate per categoria': 'Income by category',
    'Home': 'Home', 'Spese': 'Expenses', 'Impossibile caricare i dati': 'Unable to load data',
    'Tipo di periodo': 'Period type', 'Filtra movimenti': 'Filter transactions', 'Navigazione smartphone': 'Mobile navigation',
    'Importa GnuCash': 'Import GnuCash', 'Importa movimenti': 'Import transactions', 'Esporta archivio locale': 'Export local archive',
    'Termina la sessione protetta': 'End the secure session', 'Esci': 'Log out', 'Finanze personali': 'Personal finance',
    'GESTIONE DEL CONTO': 'ACCOUNT OVERVIEW', 'Entrate, uscite e andamento dei tuoi conti in un colpo d’occhio.': 'Review income, expenses and account trends at a glance.',
    'Conto': 'Account', 'Seleziona conto liquido': 'Select liquid account', 'Periodo precedente': 'Previous period', 'Periodo successivo': 'Next period',
    'Periodo': 'Period', 'PDF estratto conto': 'Statement PDF', 'Excel estratto conto': 'Statement Excel', 'DEMO — DATI FITTIZI · esempi inventati, non riferiti a conti reali': 'DEMO — SAMPLE DATA · fictional examples, not linked to real accounts',
    'Flussi in entrata': 'Incoming cash flow', 'Flussi in uscita': 'Outgoing cash flow', 'Saldo netto del periodo': 'Net period balance',
    'Saldo conto': 'Account balance', 'Da classificare': 'Needs classification', 'nel periodo selezionato': 'in the selected period',
    'movimenti in entrata meno uscita': 'incoming transactions minus outgoing transactions', 'saldo ricostruito dai movimenti': 'balance reconstructed from transactions',
    'conferma per insegnare una regola': 'confirm to teach a rule', 'CONFRONTO STORICO': 'HISTORICAL COMPARISON', 'Flussi mensili': 'Monthly cash flow',
    'Movimenti salvati': 'Saved transactions', 'Nessun movimento da mostrare': 'No transactions to display', 'DOVE VANNO I SOLDI': 'WHERE THE MONEY GOES',
    'Uscite per categoria': 'Expenses by category', 'Tutti i conti liquidi': 'All liquid accounts', 'Mostra tutti i movimenti': 'Show all transactions',
    'Rivedi movimenti': 'Review transactions', 'Non riuscito': 'Failed', 'Riuscito': 'Successful', 'Da rivedere': 'Needs review',
    'Confermato': 'Confirmed', 'Suddiviso': 'Split', 'Allegati': 'Attachments', 'Storico': 'History', 'Elimina': 'Delete',
    'PREFERENZE': 'PREFERENCES', 'STRUTTURA CONTABILE': 'ACCOUNT STRUCTURE', 'DOCUMENTI E ALLEGATI': 'DOCUMENTS AND ATTACHMENTS',
    'PIANIFICAZIONE': 'PLANNING', 'ANALISI': 'ANALYSIS', 'APPRENDIMENTO LOCALE': 'LOCAL LEARNING', 'CONTROLLO SPESE': 'SPENDING REVIEW',
    'REGISTRO': 'LOG', 'REGISTRO COMPLETO': 'FULL LOG', 'RISULTATO DEL PERIODO': 'PERIOD RESULT', 'STESSO PERIODO': 'SAME PERIOD',
    'Archivio centralizzato, importazione ed esportazione.': 'Central archive, import and export.',
    'I dati sono conservati nel database del server domestico e condivisi tra i dispositivi autorizzati.': 'Data is stored in the home server database and shared with authorized devices.',
    'Connessione al server domestico': 'Connection to home server', 'Connessione': 'Connection', 'Server domestico': 'Home server',
    'Caricamento in corso': 'Loading', 'Caricamento archivio…': 'Loading archive…', 'Caricamento budget…': 'Loading budget…', 'Caricamento…': 'Loading…',
    'Archivio non disponibile': 'Archive unavailable', 'Server non raggiungibile': 'Server unavailable', 'Verifica in corso…': 'Checking…',
    'Completato': 'Complete', 'Operazione completata': 'Operation complete', 'Aggiorna registro': 'Refresh log', 'Azzera filtri': 'Clear filters',
    'Azzera': 'Clear', 'Annulla': 'Cancel', 'Continua': 'Continue', 'Chiudi': 'Close', 'Riprova': 'Retry', 'Va bene': 'OK',
    'Aggiungi conto': 'Add account', 'Aggiungi riga': 'Add row', 'Nuovo conto': 'New account', 'Crea conto': 'Create account',
    'Nuovo movimento': 'New transaction', 'Aggiungi movimento': 'Add transaction', 'Applica ai selezionati': 'Apply to selected',
    'Deseleziona tutti': 'Deselect all', 'Seleziona tutti i risultati': 'Select all results', 'Seleziona': 'Select', 'Selezione dei conti': 'Account selection',
    'Importa da Excel': 'Import from Excel', 'Importa un file QIF, Excel o un salvataggio GnuCash.': 'Import a QIF, Excel or GnuCash file.',
    'Conferma importazione': 'Confirm import', 'Escludi duplicati': 'Exclude duplicates', 'Esporta Excel': 'Export Excel', 'Esporta PDF': 'Export PDF',
    'XLSX report': 'Report XLSX', 'PDF report': 'Report PDF', 'PDF mensile': 'Monthly PDF', 'XLSX mensile': 'Monthly XLSX',
    'Esporta guida in PDF': 'Export guide to PDF', 'Stampa PDF': 'Print PDF', 'Scarica modello Excel completo': 'Download full Excel template',
    'Confronta entrate, uscite e cause del saldo sul periodo scelto.': 'Compare income, expenses and balance drivers for the selected period.',
    'Confronto per anno': 'Yearly comparison', 'Confronto storico': 'Historical comparison', 'Flussi mensili per anno': 'Monthly cash flow by year',
    'Entrate e uscite': 'Income and expenses', 'Entrate': 'Income', 'Uscite': 'Expenses', 'Saldo netto': 'Net balance', 'Netto': 'Net',
    'Trasferimenti': 'Transfers', 'Anno precedente': 'Previous year', 'Anno': 'Year', 'Mese': 'Month', 'Data': 'Date', 'Data e ora': 'Date and time',
    'Da': 'From', 'Al': 'To', 'Data da': 'Date from', 'Data a': 'Date to', 'Intervallo selezionato': 'Selected range',
    'Importo': 'Amount', 'Importo (€)': 'Amount (€)', 'Importo rilevato': 'Detected amount', 'Importo rilevato (€)': 'Detected amount (€)',
    'Importo assegnato': 'Assigned amount', 'Importo massimo (€)': 'Maximum amount (€)', 'Importo minimo (€)': 'Minimum amount (€)',
    'Importo tipico': 'Typical amount', 'Totale assegnato': 'Total assigned', 'Residuo': 'Remaining', 'Residuo spese': 'Remaining expenses',
    'Categoria': 'Category', 'Categoria / contropartita': 'Category / counterpart', 'Categoria o contropartita': 'Category or counterpart',
    'Categoria di entrata': 'Income category', 'Categoria di spesa': 'Expense category', 'Contropartita': 'Counterpart', 'Contropartita attuale': 'Current counterpart',
    'Nuova contropartita': 'New counterpart', 'Scegli nuova contropartita…': 'Choose a new counterpart…', 'Beneficiario / descrizione': 'Payee / description',
    'Descrizione': 'Description', 'Testo libero': 'Free text', 'Testo riconosciuto': 'Recognized text', 'Testo, fornitore, CF o codice tributo': 'Text, supplier, tax ID or tax code',
    'Conto corrente': 'Bank account', 'Conto liquido': 'Liquid account', 'Conto associato': 'Linked account', 'Classificazione economica': 'Economic classification',
    'Tipo di conto economico': 'Income/expense account type', 'Tipo GnuCash': 'GnuCash type', 'Tipo': 'Type', 'Gerarchia': 'Hierarchy',
    'Budget/Report': 'Budget/Reports', 'Budget': 'Budget', 'Budget mensile': 'Monthly budget', 'Budget mensile (€)': 'Monthly budget (€)',
    'Budget delle entrate': 'Income budget', 'Budget delle uscite': 'Expense budget', 'Mutuo': 'Mortgage', 'Movimenti da rivedere': 'Transactions to review',
    'Report dei flussi': 'Cash flow report', 'Scostamenti di spesa dalla media': 'Spending deviations from average', 'Scostamenti per categoria': 'Deviations by category',
    'Scostamento dalla media': 'Deviation from average', 'Scostamento': 'Deviation', 'Media attesa': 'Expected average', 'Variazione annua': 'Year-over-year change',
    'Variazione % media': 'Change from average (%)', 'Periodi omogenei': 'Comparable periods', 'Stesso periodo nei quattro anni': 'Same period across four years',
    'Entrata effettiva': 'Actual income', 'Entrate effettive:': 'Actual income:', 'Entrate previste': 'Forecast income', 'Entrate programmate': 'Scheduled income',
    'Entrate stimate': 'Estimated income', 'Spesa effettiva': 'Actual spending', 'Spesa periodo': 'Period spending', 'Spese previste': 'Forecast expenses',
    'Uscite programmate': 'Scheduled expenses', 'Uscite stimate': 'Estimated expenses', 'Spese ricorrenti': 'Recurring expenses', 'Spese variabili': 'Variable expenses',
    'Previsioni liquidità': 'Cash flow forecast', 'Saldo a 12 mesi': '12-month balance', 'Saldo previsto': 'Forecast balance', 'Saldo minimo previsto': 'Forecast minimum balance',
    'Saldo iniziale previsto': 'Forecast opening balance', 'Saldo finale previsto': 'Forecast closing balance', 'Saldo ultimo mese chiuso': 'Last closed month balance',
    'Andamento previsto mese per mese': 'Forecast month by month', 'Ricorrenze e impegni': 'Recurring items and commitments', 'Frequenza': 'Frequency',
    'Giorno previsto': 'Expected day', 'Occorrenze': 'Occurrences', 'Prima occorrenza': 'First occurrence', 'Prossima data': 'Next date',
    'Ultima occorrenza (facoltativa)': 'Last occurrence (optional)', 'Una tantum': 'One-time', 'Settimanale': 'Weekly', 'Quindicinale': 'Biweekly',
    'Mensile': 'Monthly', 'Bimestrale': 'Every two months', 'Trimestrale': 'Quarterly', 'Quadrimestrale': 'Every four months', 'Semestrale': 'Half-yearly', 'Annuale': 'Yearly',
    'Ricerca avanzata': 'Advanced search', 'Cerca': 'Search', 'Cerca documenti': 'Search documents', 'Cerca nei nomi dei file e nel testo estratto da PDF e immagini. I dati riconosciuti automaticamente possono richiedere una verifica.': 'Search file names and text extracted from PDFs and images. Automatically recognized data may need review.',
    'Imposta i filtri e avvia la ricerca': 'Set filters and start the search', 'Filtri salvati…': 'Saved filters…', 'Salva filtro': 'Save filter',
    'Filtra per periodo e contropartita; seleziona i movimenti da correggere anche in blocco.': 'Filter by period and counterpart; select transactions for bulk correction.',
    'Filtra tutti i movimenti dell’archivio, non soltanto quelli della pagina corrente.': 'Search all transactions in the archive, not just the current page.',
    'Tutte le date': 'All dates', 'Tutte le contropartite': 'All counterparts', 'Tutti i movimenti': 'All transactions', 'Tutte': 'All', 'Tutti': 'All',
    'Storico': 'History', 'Filtri': 'Filters', 'Mostra altri 10': 'Show 10 more', 'Precedenti': 'Previous', 'Successivi ›': 'Next ›', 'Altre azioni': 'More actions',
    'Archivio documenti': 'Document archive', 'Documento': 'Document', 'Categoria': 'Category', 'Fornitore / ente': 'Supplier / organization',
    'Data documento': 'Document date', 'Numero documento': 'Document number', 'Stato OCR': 'OCR status', 'Contabile': 'Bank receipt', 'Bollettino': 'Payment slip',
    'Fattura': 'Invoice', 'Estratto conto': 'Bank statement', 'Altro': 'Other', 'Documento non collegato a un movimento': 'Document not linked to a transaction',
    'Non collegato': 'Not linked', 'In attesa': 'Pending', 'Completato': 'Complete', 'Errore': 'Error', 'Apri': 'Open', 'Modifica': 'Edit', 'Scarica': 'Download',
    'Carica documento': 'Upload document', 'Carica qui fatture, estratti conto, contabili o altri documenti autonomi.': 'Upload invoices, bank statements, receipts or other documents here.',
    'Correggi dati documento': 'Edit document details', 'Controlla i dati riconosciuti dall’OCR. Puoi correggere i campi non corretti; le tue modifiche saranno mantenute anche dopo successive scansioni.': 'Review the data recognized by OCR. You can correct fields and your changes will be kept after future scans.',
    'La classificazione e i metadati sono suggerimenti estratti automaticamente; controllali sul documento originale.': 'Classification and metadata are automatic suggestions; verify them against the original document.',
    'Cerca movimenti': 'Search transactions', 'Non sono stati trovati risultati.': 'No results found.', 'Nessun documento trovato.': 'No documents found.',
    'Nessun risultato. Prova con parole diverse.': 'No results. Try different words.', 'Nessun risultato. Prova con parole diverse.': 'No results. Try different words.',
    'Piano dei conti': 'Chart of accounts', 'Conti nel piano': 'Accounts in chart', 'Nuovo PIN': 'New PIN', 'PIN attuale': 'Current PIN',
    'Conferma nuovo PIN': 'Confirm new PIN', 'Aggiorna PIN': 'Update PIN', 'Cambia PIN amministratore': 'Change administrator PIN',
    'Il PIN è composto da 6 cifre. Dopo la modifica, le altre sessioni aperte verranno disconnesse.': 'The PIN has 6 digits. Other open sessions will be signed out after the change.',
    'Nome o percorso conto': 'Account name or path', 'Conto economico (entrata o uscita)': 'Income/expense account', 'Conti importati da GnuCash, con distinzione tra voci patrimoniali ed economiche.': 'Accounts imported from GnuCash, distinguishing balance-sheet and income/expense accounts.',
    'La classificazione semplificata non sostituisce il tipo originale GnuCash. I conti tecnici e strutturali restano distinti.': 'The simplified classification does not replace the original GnuCash type. Technical and structural accounts remain distinct.',
    'Automatico + manuale': 'Automatic + manual', 'Classificazione gerarchica': 'Hierarchy classification', 'Ha sottoconti': 'Has subaccounts',
    'Ha sottoconti e movimenti diretti': 'Has subaccounts and direct transactions', 'Conto senza sottoconti': 'Account without subaccounts',
    'Includi nel Budget/Report': 'Include in Budget/Reports', 'Da verificare': 'Needs review', 'Patrimoniale': 'Balance sheet', 'Economica': 'Income/expense', 'Tecnica': 'Technical', 'Strutturale': 'Structural',
    'Rinomina': 'Rename', 'Tag': 'Tags', 'Tipo attuale': 'Current type', 'Automatico': 'Automatic', 'Mastro': 'Master', 'Mastro e conto': 'Master and account',
    'Nessun conto presente.': 'No accounts found.', 'Esportazione completa': 'Full export', 'conti': 'accounts',
    'Regole apprese': 'Learned rules', 'Regole imparate': 'Learned rules', 'Associazioni costruite dalle tue conferme e, se importato, dalla cronologia GnuCash locale.': 'Associations learned from your confirmations and, if imported, your local GnuCash history.',
    'Campo': 'Field', 'Beneficiario': 'Payee', 'Memo': 'Memo', 'Rimuovi': 'Remove', 'Conferme': 'Confirmations', 'Confermando un conto, la regola viene salvata solo in questo browser. I movimenti suddivisi o ambigui vanno controllati prima della registrazione.': 'Confirming an account saves the rule in this browser only. Review split or ambiguous transactions before confirming them.',
    'La tua conferma migliora i suggerimenti successivi.': 'Your confirmation improves future suggestions.', 'Le regole si formeranno con l’uso': 'Rules will build as you use the app',
    'Impostazioni': 'Settings', 'Sicurezza connessione': 'Connection security', 'Scarica certificato CA': 'Download CA certificate',
    'Backup e ripristino': 'Backup and restore', 'Backup completo SQLite': 'Full SQLite backup', 'Scarica database SQLite': 'Download SQLite database',
    'Esporta backup JSON': 'Export JSON backup', 'Ripristina da file JSON': 'Restore from JSON file', 'Ripristina database SQLite': 'Restore SQLite database',
    'Backup · Google Drive': 'Backup · Google Drive', 'Collega Google Drive': 'Connect Google Drive', 'Scollega Google Drive': 'Disconnect Google Drive',
    'Backup disponibili su Google Drive': 'Available Google Drive backups', 'Nessun backup caricato': 'No backup uploaded', 'Esegui backup adesso': 'Back up now',
    'Ultimo backup notturno': 'Latest overnight backup', 'Ultimo backup di sessione': 'Latest session backup', 'Esito ultimo logout': 'Last logout result',
    'Collega il tuo account Google una sola volta. I backup vengono salvati nella cartella “Gestione C-C Backup” del tuo Drive. I file non sono cifrati.': 'Connect your Google account once. Backups are saved in the “Gestione C-C Backup” folder in Drive. Files are not encrypted.',
    'Conservazione': 'Retention', 'Spazio allegati': 'Attachment storage', 'Utilizzo': 'Usage', 'Eventi disponibili': 'Available events',
    'Registro accessi': 'Access log', 'Registro degli eventi di sicurezza conservati per 30 giorni. Per impostazione iniziale vengono mostrati gli ultimi 10; puoi filtrare lo storico per data, evento ed esito.': 'Security events are kept for 30 days. The latest 10 are shown initially; filter the history by date, event and outcome.',
    'Evento': 'Event', 'Esito': 'Outcome', 'Indirizzo IP': 'IP address', 'Tutti gli eventi': 'All events', 'Tutti gli esiti': 'All outcomes',
    'Accesso': 'Login', 'Accesso app mobile': 'Mobile app login', 'Uscita': 'Logout', 'Uscita app mobile': 'Mobile app logout', 'Sessione scaduta': 'Session expired',
    'Blocco temporaneo': 'Temporary lockout', 'Scaduta': 'Expired', 'Bloccato': 'Blocked',
    'Token integrazione': 'Integration token', 'Genera / rinnova token': 'Generate / renew token', 'Revoca token': 'Revoke token', 'Nascondi token': 'Hide token',
    'Client ID': 'Client ID', 'Client Secret': 'Client secret', 'Token restituito da rclone authorize': 'Token returned by rclone authorize',
    'Genera una credenziale dedicata per collegare Home Assistant. Il token consente esclusivamente la lettura degli stati tecnici e l’avvio dei comandi autorizzati: non permette di leggere conti, movimenti o documenti.': 'Generate a dedicated credential for Home Assistant. The token only reads technical states and starts authorized commands; it cannot read accounts, transactions or documents.',
    'Copialo subito nella configurazione dell’integrazione Home Assistant. Non sarà possibile visualizzarlo nuovamente: se lo perdi, dovrai generarne uno nuovo.': 'Copy it into the Home Assistant integration settings now. It cannot be shown again; if lost, generate a new one.',
    'Cancellazione dei movimenti': 'Delete transactions', 'Elimina la cronologia importata e le regole imparate, mantenendo il piano dei conti.': 'Delete imported history and learned rules while keeping the chart of accounts.',
    'Elimina movimenti e regole': 'Delete transactions and rules', 'Cancellazione dei dati personali': 'Delete personal data',
    'Guida all’utilizzo': 'User guide', 'Consulta la guida completa oppure cerca un argomento specifico.': 'Browse the complete guide or search for a specific topic.',
    'Lingua guida': 'Guide language', 'Cerca un argomento o una funzione…': 'Search topics or features…', 'Cerca un argomento o una funzione...': 'Search topics or features...',
    'Apri tutta la guida': 'Open the full guide', 'Chiudi tutti i capitoli': 'Close all chapters', 'Puoi aprire i singoli capitoli oppure visualizzare tutta la guida in un’unica pagina.': 'Open individual chapters or display the entire guide on one page.',
    'Nessun risultato. Prova con parole diverse.': 'No results. Try different words.', 'capitoli trovati': 'chapters found',
    'Le ricorrenze confermate alimentano la previsione, ma non vengono registrate come movimenti contabili.': 'Confirmed recurring items feed the forecast but are not recorded as transactions.',
    'Orizzonte 12 mesi. I dati effettivi, gli impegni e le stime saranno mantenuti distinti.': '12-month horizon. Actuals, commitments and estimates remain separate.',
    'Solo impegni programmati e stime future; i movimenti effettivi non sono riportati in questa proiezione.': 'Scheduled commitments and future estimates only; actual transactions are excluded from this projection.',
    'Nota: più conti attivi selezioni, più tempo può richiedere il calcolo della previsione.': 'Note: selecting more active accounts may increase forecast calculation time.',
    'Previsione modificabile per categoria e confronto con gli importi effettivi.': 'Forecast by category, with editable values and comparison to actual amounts.',
    'Proposta automatica basata sullo storico. Ogni mese conserva la propria versione: le rigenerazioni non sovrascrivono i budget precedenti.': 'Automatic proposal based on history. Each month keeps its own version; regenerating does not overwrite previous budgets.',
    'Proposte rilevate': 'Detected proposals', 'Conferma budget': 'Confirm budget', 'Genera proposta automatica': 'Generate automatic proposal',
    'Ricalcola budget gennaio–ottobre': 'Recalculate January–October budgets', 'Salva modifiche come nuova versione': 'Save changes as a new version', 'Salva correzioni': 'Save corrections',
    'Questa applicazione utilizza HTTPS con una CA privata generata sul server domestico. Installa il certificato CA sui dispositivi autorizzati per eliminare l’avviso di sicurezza del browser.': 'This application uses HTTPS with a private CA generated on the home server. Install the CA certificate on authorized devices to remove the browser security warning.',
    'Massimo 5 MB per file e 15 MB complessivi per movimento.': 'Maximum 5 MB per file and 15 MB total per transaction.', 'UPLOAD · Carica allegato': 'UPLOAD · Attach file',
    'Nessun allegato associato a questo movimento.': 'No attachments linked to this transaction.', 'Allegati del movimento': 'Transaction attachments',
    'Ricalcolare i budget storici?': 'Recalculate historical budgets?', 'Inserisci il percorso del conto. Se il conto padre è già presente, verrà collegato automaticamente.': 'Enter the account path. If the parent account exists, it will be linked automatically.',
    'Inseriscilo direttamente nel registro del conto.': 'Enter it directly in the account register.', 'Conferma nuovo PIN': 'Confirm new PIN',
    'Cerca categoria o conto…': 'Search category or account…', 'Periodo selezionato': 'Selected period', 'Tutte le contropartite': 'All counterparts',
    'Seleziona tutti i conti liquidi oppure uno o più conti. La selezione viene salvata nell’archivio.': 'Select all liquid accounts or one or more accounts. Your selection is saved in the archive.',
    'Importa un file QIF, Excel o un salvataggio GnuCash.': 'Import a QIF, Excel or GnuCash file.', 'Piano dei conti e categorie': 'Chart of accounts and categories',
    'Non posso uscire in sicurezza: il salvataggio finale non è riuscito. Verifica la connessione e riprova.': 'I cannot safely log out because the final save failed. Check the connection and try again.',
    'Non è stato possibile confermare il logout con il server. La sessione potrebbe essere ancora attiva: verifica la connessione e riprova prima di chiudere il browser.': 'The server could not confirm logout. Your session may still be active; check the connection and try again before closing the browser.',
    'Formato backup non riconosciuto.': 'Unrecognized backup format.', 'Il file selezionato non è un backup compatibile.': 'The selected file is not a compatible backup.', 'Il backup supera i limiti consentiti.': 'The backup exceeds the allowed limits.',
    'Ripristinare questo backup?': 'Restore this backup?', 'Backup ripristinato': 'Backup restored', 'Backup non valido': 'Invalid backup',
    'Nessuno scostamento calcolabile nel periodo.': 'No deviation can be calculated for this period.', 'Nessuno scostamento calcolabile.': 'No deviation can be calculated.',
    'Tutti i dati sono aggiornati': 'All data is up to date', 'Aggiornato al': 'Updated on', 'Importazione non riuscita': 'Import failed',
    'Anteprima bloccata': 'Preview blocked', 'Consenti le finestre a comparsa per aprire il documento.': 'Allow pop-ups to open the document.',
    'Categoria non aggiornata': 'Category not updated', 'Eliminazione non riuscita': 'Deletion failed', 'Download non riuscito.': 'Download failed.',
    'Rimuovi': 'Remove', 'Esportazione completa': 'Full export', 'Scegli': 'Choose', 'Crea': 'Create', 'Salva': 'Save', 'Elimina': 'Delete',
    'Ottobre': 'October', 'Gennaio': 'January', 'Febbraio': 'February', 'Marzo': 'March', 'Aprile': 'April', 'Maggio': 'May', 'Giugno': 'June',
    'Luglio': 'July', 'Agosto': 'August', 'Settembre': 'September', 'Novembre': 'November', 'Dicembre': 'December',
    'Gen': 'Jan', 'Feb': 'Feb', 'Mar': 'Mar', 'Apr': 'Apr', 'Mag': 'May', 'Giu': 'Jun', 'Lug': 'Jul', 'Ago': 'Aug', 'Set': 'Sep', 'Ott': 'Oct', 'Nov': 'Nov', 'Dic': 'Dec',
    'Patrimoniale': 'Balance sheet', 'Passività': 'Liabilities', 'Patrimonio netto': 'Equity', 'Attività': 'Assets', 'Spese': 'Expenses', 'Banca': 'Bank', 'Contanti': 'Cash',
    'Carta di credito': 'Credit card', 'Titoli': 'Securities', 'Fondi comuni': 'Mutual funds', 'Valuta': 'Currency', 'Crediti': 'Receivables', 'Debiti verso fornitori': 'Payables', 'Linea di credito': 'Credit line',
    'Il browser ha bloccato la finestra di stampa. Consenti i popup per questa pagina e riprova.': 'The browser blocked the print window. Allow pop-ups for this page and try again.',
    'Entrate previste': 'Forecast income', 'Uscite previste': 'Forecast expenses', 'Importati': 'Imported', 'Nessun documento trovato.': 'No documents found.',
    'Accesso': 'Login', 'Affidabilità': 'Confidence', 'Analizza movimenti e proponi ricorrenze': 'Analyze transactions and suggest recurring items',
    'Attendere completamento del calcolo': 'Wait for the calculation to finish', 'Collegamento': 'Connection', 'Da assegnare': 'Unassigned', 'Dettaglio': 'Details',
    'Filtra tutti i movimenti dell’archivio, non soltanto quelli della pagina corrente.': 'Filter every transaction in the archive, not only those on the current page.',
    'I trasferimenti tra conti sono mostrati a parte.': 'Transfers between accounts are shown separately.',
    'Il budget usa le imputazioni dirette alle categorie: i conti Mastro non vengono conteggiati una seconda volta. Trasferimenti e movimenti da classificare sono esclusi.': 'Budgets use direct category postings. Master accounts are not counted twice. Transfers and transactions awaiting classification are excluded.',
    'La selezione può includere movimenti su più pagine; quelli ripartiti su più contropartite si modificano singolarmente.': 'Your selection can include transactions across multiple pages; transactions split across multiple counterparts must be edited individually.',
    'Seleziona tutti i risultati': 'Select all results', 'Nessun movimento corrisponde ai filtri.': 'No transactions match these filters.',
    'Nessuna proposta. Analizza i movimenti confermati per cercare ricorrenze.': 'No suggestions. Analyze confirmed transactions to find recurring items.',
    'Il documento include i conti e i metadati attualmente presenti nell’archivio. I movimenti non sono esportati.': 'This document includes accounts and metadata currently in the archive. Transactions are not exported.',
    'Testo non ancora disponibile': 'Text not available yet', 'Nessun allegato associato a questo movimento.': 'No attachments linked to this transaction.',
    'Dal PC Windows crea un OAuth Client ID di tipo “Desktop app” nella Google Cloud Console, abilita Google Drive API e usa il comando rclone indicato qui sotto. Incolla poi il token JSON generato.': 'On a Windows PC, create an OAuth Client ID of type “Desktop app” in Google Cloud Console, enable the Google Drive API and run the rclone command below. Then paste the generated JSON token.',
    'Seleziona movimento': 'Select transaction', 'Ricalcolare i budget storici?': 'Recalculate historical budgets?',
    'Ripristinare il backup da Google Drive?': 'Restore the backup from Google Drive?', 'Ripristinare questo backup?': 'Restore this backup?',
    'Conferma nuovo PIN': 'Confirm new PIN', 'La tua conferma migliora i suggerimenti successivi.': 'Your confirmation improves future suggestions.',
    'Nuovo token – mostrato una sola volta': 'New token – shown once', 'Token restituito da rclone authorize': 'Token returned by rclone authorize',
    'Apri report': 'Open report', 'Apri il registro filtrato': 'Open filtered register', 'Movimento': 'Transaction', 'Riparto': 'Split',
    'Esempio': 'Example', 'Stato': 'Status', 'Affidabilità suggerimento': 'Suggestion confidence', 'Tipo attuale': 'Current type',
    'Confermando un conto, la regola viene salvata solo in questo browser. I movimenti suddivisi o ambigui vanno controllati prima della registrazione.': 'Confirming an account saves the rule in this browser only. Review split or ambiguous transactions before confirming them.',
    'Conservazione: 1 backup di sessione e gli ultimi 3 backup notturni (ore 03:00, ora italiana). Il backup alla chiusura della scheda è un tentativo; il comando Esci attende il completamento.': 'Retention: 1 session backup and the latest 3 overnight backups (03:00, local time). A backup on tab close is best effort; Log out waits for completion.',
    'ⓘ L’archivio documenti ha raggiunto 100 MB. È un avviso: puoi continuare a caricare allegati.': 'ⓘ The document archive has reached 100 MB. This is a warning; you can continue uploading attachments.',
    'Controlla i dati riconosciuti dall’OCR. Puoi correggere i campi non corretti; le tue modifiche saranno mantenute anche dopo successive scansioni.': 'Review the data recognized by OCR. You can correct fields and your changes will be kept after future scans.',
    'Controlla i dati riconosciuti dall\'OCR. Puoi correggere i campi non corretti; le tue modifiche saranno mantenute anche dopo successive scansioni.': 'Review the data recognized by OCR. You can correct fields and your changes will be kept after future scans.',
    'La classificazione e i metadati sono suggerimenti estratti automaticamente; controllali sul documento originale.': 'Classification and metadata are automatic suggestions; verify them against the original document.',
    'Tutto': 'All', 'Tutte': 'All', 'Attiva': 'Active', 'Non attivo': 'Inactive', 'Conferma': 'Confirm', 'Ignora': 'Ignore', 'Escludi': 'Exclude',
    'Nuovo token': 'New token', 'Aggiorna': 'Refresh', 'Scarica': 'Download', 'Carica': 'Upload', 'Ricalcola': 'Recalculate', 'Salva riparto': 'Save split',
    'Salva correzioni': 'Save corrections', 'PDF estratto conto': 'Statement PDF', 'Excel estratto conto': 'Statement Excel', 'Stampa PDF': 'Print PDF',
    'Il server non ha restituito il database.': 'The server did not return the database.', 'Archivio aggiornato': 'Archive updated', 'Stato aggiornato': 'Status updated',
    'ⓘ L’archivio documenti ha raggiunto 100 MB. È un avviso: puoi continuare a caricare allegati.': 'ⓘ The document archive has reached 100 MB. This is a notice; you can continue uploading attachments.',
    'ⓘ L\'archivio documenti ha raggiunto 100 MB. È un avviso: puoi continuare a caricare allegati.': 'ⓘ The document archive has reached 100 MB. This is a notice; you can continue uploading attachments.',
    'Seleziona tutti i conti liquidi oppure uno o più conti. La selezione viene salvata nell’archivio.': 'Select all liquid accounts or one or more accounts. Your selection is saved in the archive.',
    'Copialo subito nella configurazione dell’integrazione Home Assistant. Non sarà possibile visualizzarlo nuovamente: se lo perdi, dovrai generarne uno nuovo.': 'Copy it now into the Home Assistant integration settings. It cannot be viewed again; if lost, you will need to generate a new one.',
    'Inserisci il percorso del conto. Se il conto padre è già presente, verrà collegato automaticamente.': 'Enter the account path. If the parent account already exists, it will be linked automatically.',
    'Associazioni costruite dalle tue conferme e, se importato, dalla cronologia GnuCash locale.': 'Associations learned from your confirmations and, if imported, from your local GnuCash history.',
    'Le regole si formeranno con l’uso': 'Rules will be learned as you use the app',
    'Conferma il conto suggerito su un movimento per iniziare.': 'Confirm a suggested account on a transaction to get started.'
  };

  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  let language = localStorage.getItem(storageKey) === 'en' ? 'en' : 'it';
  let observer;

  function translateValue(value) {
    const original = String(value ?? '');
    const trimmed = original.trim();
    if (language !== 'en' || !trimmed) return original;
    const translated = english[trimmed];
    if (!translated) {
      const prefixes = [
        [/^Database: /, 'Database: '], [/^Dimensione: /, 'Size: '], [/^Suggerimento: /, 'Suggestion: '],
        [/^Riparto: /, 'Split: '], [/^Anteprima: /, 'Preview: '], [/^Movimenti /, 'Transactions ']
      ];
      for (const [pattern, replacement] of prefixes) {
        if (pattern.test(trimmed)) return original.replace(trimmed, trimmed.replace(pattern, replacement));
      }
      const count = trimmed.match(/^(\d+) (movimenti|conti|documenti trovati|documenti|capitoli trovati)$/i);
      if (count) {
        const word = ({ movimenti: 'transactions', conti: 'accounts', 'documenti trovati': 'documents found', documenti: 'documents', 'capitoli trovati': 'chapters found' })[count[2].toLowerCase()];
        return original.replace(trimmed, `${count[1]} ${word}`);
      }
      const statusCount = trimmed.match(/^(\d+) (da rivedere|regole|selezionati|allegati)$/i);
      if (statusCount) {
        const word = ({ 'da rivedere': 'to review', 'regole': 'rules', 'selezionati': 'selected', 'allegati': 'attachments' })[statusCount[2].toLowerCase()];
        return original.replace(trimmed, `${statusCount[1]} ${word}`);
      }
      return original;
    }
    return original.replace(trimmed, translated);
  }

  function isUserContent(node) {
    return Boolean(node.parentElement?.closest('.account-path-name,.account-tags,.document-name,.document-excerpt,.name-primary,.transaction-causale,.transaction-description,.category-label,[data-user-content],#usageGuide,.language-toggle'));
  }

  function translateNode(node) {
    if (!node || node.nodeType !== Node.TEXT_NODE || isUserContent(node)) return;
    const current = node.nodeValue || '';
    let record = originalText.get(node);
    if (!record || current !== record.last) {
      record = { source: current, last: current };
      originalText.set(node, record);
    }
    const next = language === 'it' ? record.source : translateValue(record.source);
    if (current !== next) node.nodeValue = next;
    record.last = next;
  }

  function translateAttributes(element) {
    if (!(element instanceof Element) || element.closest('#usageGuide')) return;
    let sources = originalAttributes.get(element);
    if (!sources) { sources = new Map(); originalAttributes.set(element, sources); }
    for (const name of ['aria-label', 'title', 'placeholder', 'alt']) {
      if (!element.hasAttribute(name)) continue;
      const current = element.getAttribute(name) || '';
      let record = sources.get(name);
      if (!record || current !== record.last) {
        record = { source: current, last: current };
        sources.set(name, record);
      }
      const next = language === 'it' ? record.source : translateValue(record.source);
      if (current !== next) element.setAttribute(name, next);
      record.last = next;
    }
  }

  function translateSubtree(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.parentElement || node.parentElement.closest('script,style,textarea,[contenteditable="true"]')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    textNodes.forEach(translateNode);
    if (root instanceof Element) translateAttributes(root);
    root.querySelectorAll?.('*').forEach(translateAttributes);
  }

  function setLanguage(next, persist = true) {
    language = next === 'en' ? 'en' : 'it';
    if (persist) localStorage.setItem(storageKey, language);
    window.appLanguage = language;
    document.documentElement.lang = language;
    document.querySelectorAll('[data-app-language]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.appLanguage === language));
    });
    if (observer) observer.disconnect();
    translateSubtree(document.body);
    if (observer) observer.observe(document.body, { childList: true, characterData: true, subtree: true });
    if (persist) window.dispatchEvent(new CustomEvent('app-language-change', { detail: { language } }));
  }

  window.getAppLanguage = () => language;
  window.setAppLanguage = setLanguage;
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-app-language]');
    if (button) setLanguage(button.dataset.appLanguage);
  });

  setLanguage(language, false);
  observer = new MutationObserver(records => {
    observer.disconnect();
    for (const record of records) {
      if (record.type === 'characterData') translateNode(record.target);
      for (const node of record.addedNodes || []) {
        if (node.nodeType === Node.TEXT_NODE) translateNode(node);
        else if (node.nodeType === Node.ELEMENT_NODE) translateSubtree(node);
      }
    }
    observer.observe(document.body, { childList: true, characterData: true, subtree: true });
  });
  observer.observe(document.body, { childList: true, characterData: true, subtree: true });
})();
