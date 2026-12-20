# Classifica Anime 7.8 — Mobile First

Versione web mobile-first per organizzare una classifica di anime, gestire una libreria personale, esplorare titoli, consultare il calendario delle uscite e salvare backup.

## Pubblicazione con GitHub Pages

1. Carica **il contenuto di questa cartella** nel livello principale del repository GitHub (il file `index.html` deve essere nella root).
2. Apri **Settings → Pages**.
3. Seleziona **Deploy from a branch**, branch `main`, cartella `/ (root)`, quindi salva.
4. Apri l'indirizzo GitHub Pages indicato da GitHub.

La prima apertura su un dominio `*.github.io` parte con archivio, classifica, profilo, preferenze e cronologia vuoti. Il reset iniziale è limitato a quel dominio e viene eseguito una sola volta; le successive modifiche salvate nel browser restano disponibili.

## Dati e privacy

- I dati creati nell'app vengono salvati nel browser tramite `localStorage` e `IndexedDB`.
- GitHub Pages pubblica i file dell'app, **non** i dati conservati nel browser.
- I dati non si sincronizzano automaticamente tra dispositivi. Usa la funzione Backup per trasferirli.
- Non caricare file JSON di backup personali nel repository.
- I file del repository sono pubblici se il repository è pubblico.

## Funzioni

- Classifica a fasce da cinque, ricerca e riordino.
- Libreria con schede, copertine, generi, stagioni, recensioni e note private.
- Scopri con ricerca e catalogo online, carosello in evidenza e schede informative.
- Calendario settimanale delle uscite con orari locali.
- Profilo, statistiche, impostazioni, cronologia e backup JSON.

## Note tecniche

L'app usa AniList per catalogo, immagini e calendario; è quindi necessaria una connessione internet per le funzioni online. Le risorse CSS e JavaScript sono relative a `index.html`: mantieni la struttura delle cartelle `css/` e `js/`.


## Aggiornamenti 7.8
- Impostazioni con righe e separatori ispirati alle impostazioni dei social, mantenendo tutte le opzioni esistenti.
- Nome e immagine del profilo scambiati di posizione.
- Calendario con navigazione mensile e controlli settimanali raccolti accanto a “Scegli un giorno”.
- Cronologia ricerche in Scopri con eliminazione delle singole voci.
- Generi con accenti luminosi e sfondi coordinati; le categorie senza risultati vengono nascoste.
- Traduzione facoltativa delle recensioni pubbliche AniList tramite MyMemory. Il testo viene inviato al servizio esterno solo quando si preme “Traduci”; è possibile tornare all'originale.

## Novità 8.0.1
- Ranking: il pulsante Strumenti è sostituito da Impostazioni (il salto a una fascia resta nel pulsante ⇅).
- Scorrimento laterale tra le sezioni (Ranking, Libreria, Scopri, Calendario, Profilo).
- Recensioni: traduzione dei primi 1500 caratteri + "Traduci il resto"; traduzioni ricordate sul dispositivo (non nel backup).
- Calendario riordinato; Scopri: origini Anime/Donghua/Aeni/Donghua TW, generi in una finestra, righe con "Vedi tutti" (top 50), scheda dettaglio stabile.
