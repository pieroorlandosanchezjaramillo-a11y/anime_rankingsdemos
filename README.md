# Classifica Anime 7.4.3 — struttura separata

## Avvio
Aprire `index.html` con un browser moderno. Non è richiesto un server né un processo di compilazione.

## Struttura
- `index.html`: struttura e contenuto dell’interfaccia.
- `css/base.css`: variabili, tema e stili fondamentali.
- `css/components.css`: componenti e controlli condivisi.
- `css/sections.css`: layout e sezioni specifiche.
- `js/app.js`: JavaScript originale, mantenuto come script classico per preservare l’ordine di esecuzione e le variabili condivise.

## Integrità della migrazione
La migrazione separa i blocchi CSS e JavaScript senza riscrivere la logica applicativa. Il contenuto di CSS e JavaScript è stato trasferito senza modifiche e nello stesso ordine; nell’HTML sono stati sostituiti soltanto i blocchi inline con i relativi riferimenti ai file. Sono quindi mantenuti i nomi delle chiavi di salvataggio, i dati, le funzioni e i collegamenti esistenti.

## Note sui file esterni
L’HTML originale contiene riferimenti a `manifest.webmanifest` e `icon-192.png`, ma questi file non erano presenti tra i file forniti: i riferimenti sono stati lasciati invariati e non sono stati creati asset sostitutivi. Il codice originale tenta inoltre di registrare `sw.js` soltanto quando la pagina è servita tramite HTTP/HTTPS; il file `sw.js` non era presente nel materiale di partenza. Aprendo direttamente `index.html` tramite `file://`, la registrazione del service worker non è disponibile per limitazione del browser.

## Dati personali
La migrazione non modifica le chiavi `localStorage`, il database IndexedDB, i nomi degli archivi o le strutture di backup. I dati già salvati nel browser restano associati all’origine e al profilo del browser usato per l’applicazione. Conservare comunque un backup prima di sostituire la versione precedente.

## Aggiornamento grafico mobile-first
La revisione grafica aggiunge `css/modern.css`, che aggiorna palette, superfici, spaziature, schede, filtri e navigazione mobile mantenendo i controlli e le sezioni originali. La navigazione inferiore resta pensata per il pollice su smartphone; su schermi ampi torna la navigazione superiore e il layout si adatta al desktop.

La sezione Discover mostra ora un titolo in evidenza ricavato dai dati AniList (banner quando disponibile, altrimenti copertina), che apre la scheda informativa già esistente. Restano invariati ranking, libreria, calendario, profilo, impostazioni, backup, cronologia e dati locali. Non è stato aggiunto alcun player o flusso di streaming.

## Verifiche
- Controllo sintattico JavaScript con `node --check`: superato.
- Controllo di bilanciamento delle parentesi graffe dei fogli CSS: superato.
- Il test browser headless non è stato completato nell'ambiente di preparazione; prima di sostituire la versione in uso, è consigliato aprire la cartella e verificare navigazione e Discover sul proprio browser, mantenendo un backup dei dati.
