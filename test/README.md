# Registro Ore Cantieri — PWA TEST

Questa cartella contiene la versione di prova con login, permessi, sincronizzazione Supabase e foto condivise tramite Worker/R2.

## Pubblicazione separata su GitHub Pages

1. Nel repository `gestioneorecantiere`, crea una cartella `test` nella radice.
2. Carica **dentro `test/`** tutti i file di questo pacchetto. Non sostituire i file nella radice: quelli servono alla PWA personale.
3. Il link di prova sarà `https://simonezussa-maker.github.io/gestioneorecantiere/test/`.
4. Su iPhone apri quel link in Safari e scegli **Condividi → Aggiungi alla schermata Home**. L’icona si chiamerà **Registro TEST**.

Il test usa lo stesso progetto Supabase e il gruppo assegnato all’account, ma ha database locale, chiavi sessione, impostazione Worker e cache service worker separate dal link principale. Inserisci il login del gruppo di prova. Il Worker foto è preimpostato.

Il 19 novembre 2026 sono stati aggiornati l’indirizzo principale Supabase, gli URL di ritorno consentiti e la funzione `manage-members` per aprire inviti e recupero password su `https://simonezussa-maker.github.io/gestioneorecantiere/test/`. Usa le nuove email generate dopo questo aggiornamento per le prove di attivazione.

Questa revisione usa `app.js?v=27`, `cloud.js?v=11`, `site-work.html?v=4` e cache `registro-ore-pwa-test-v8`. I rapportini distinguono cliente, cantiere, interno e autore. Il pulsante «Solo spese» azzera le ore per registrare un anticipo. L’importo deve essere positivo quando le ore sono zero.

Dal 21 novembre 2026, in Utility → Avanzamento cantiere, attiva «Cronologia» e tocca una casella per vedere chi ha messo o tolto la spunta, con data e ora. La consultazione è disponibile anche in sola lettura. Premi di nuovo «Cronologia» per tornare all’inserimento delle spunte. Gli orari sono assegnati dal server e mostrati nel fuso orario del dispositivo. Lo storico comprende i cambi effettuati dopo l’attivazione sul server. L’eliminazione di una lavorazione elimina anche le sue spunte e la relativa cronologia.

La migrazione `202611200002_site_work_history.sql` è già stata applicata al progetto Supabase TEST `xpqznrkioghpexgvtenh` il 21 novembre. Per pubblicare questa revisione basta caricare i file della PWA nella cartella `test/`.

I backup JSON sono portabili e comprendono le foto presenti localmente. La PWA TEST e quella personale non condividono il database del browser.

Sono disponibili anche questi comandi.

- L’intestazione mostra l’ultimo aggiornamento dell’archivio, gli invii in corso, le modifiche in attesa e gli errori. In Avanzamento cantiere compare anche l’ora dell’ultimo aggiornamento della tabella.
- Cerca lavorazioni e interni nei due campi sopra la tabella. Il totale complessivo continua a indicare l’intero cantiere.
- In Gestisci lavorazioni → Modelli di lavorazioni salva l’elenco del cantiere con un nome. I modelli sono condivisi nel gruppo. Applicandoli vengono aggiunte le lavorazioni mancanti con spunte vuote. La gestione richiede il permesso Gestisci tabella lavori, oppure il ruolo amministratore o titolare.
- Dopo una propria spunta appare Annulla ultima spunta. Il server verifica che sia ancora l’ultimo cambio di stato di quella casella e che appartenga all’utente. L’annullamento compare nella cronologia.
- Attiva Note e tocca una casella per leggerne o modificarne la nota condivisa. Un punto segnala le note presenti, che compaiono anche nella vista Per interno. Il permesso Aggiorna spunte abilita anche la modifica delle note. In sola lettura si possono consultare. Le modifiche simultanee vengono segnalate e il testo ancora da salvare resta nel campo.

Le migrazioni 202611210001_site_work_tools.sql e 202611210002_history_note_compat.sql sono già attive su Supabase TEST. La cronologia delle note è disponibile nei client aggiornati.

In Avanzamento cantiere è disponibile Esporta. La scelta iniziale segue i filtri della tabella e l’interno aperto nella vista Per interno. Si possono cercare e selezionare altri interni e lavorazioni. Crea PDF o Crea Excel prepara la tabella con gli stati aggiornati dal gruppo, il nome del cantiere e la data di esportazione. Il PDF usa più pagine con intestazioni ripetute. L’Excel mantiene bloccate le intestazioni e la colonna delle lavorazioni. Il comando è disponibile anche in sola lettura.

Dopo la creazione premi Condividi. Nella PWA è disponibile anche Scarica. Su Android si apre il menu di condivisione del telefono. Pubblica anche la cartella vendor presente nel pacchetto.

Le librerie pdf-lib 1.17.1 e fflate 0.8.3 sono incorporate per generare i file sul dispositivo. Le licenze sono incluse nella cartella vendor.
