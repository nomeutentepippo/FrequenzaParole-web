# Frequenza Parole

[**Esplora la raccolta su GitHub Pages**](https://nomeutentepippo.github.io/FrequenzaParole-web/)

Quali parole raccontano meglio un’opera? Il progetto ha raccolto le parole caratteristiche di 752 opere e repertori in altrettante sagome. Apri una scheda e passa da **Parole** a **Titolo** per scoprire la seconda versione della figura.

[![Le parole dei Queen nella sagoma di una corona](immagini/artisti/083-parole.webp)](https://nomeutentepippo.github.io/FrequenzaParole-web/#artisti/083)

## Sette raccolte

| Categoria | Schede | Esempio |
| --- | ---: | --- |
| Canzoni | 369 | [Parole parole · Mina](https://nomeutentepippo.github.io/FrequenzaParole-web/#brani/205) |
| Artisti | 123 | [Queen](https://nomeutentepippo.github.io/FrequenzaParole-web/#artisti/083) |
| Film | 50 | [Jurassic Park](https://nomeutentepippo.github.io/FrequenzaParole-web/#film/028) |
| Serie TV | 50 | [Stranger Things](https://nomeutentepippo.github.io/FrequenzaParole-web/#serie-tv/036) |
| Libri | 50 | [Alice nel paese delle meraviglie](https://nomeutentepippo.github.io/FrequenzaParole-web/#libri/001) |
| Teatro | 50 | [Amleto](https://nomeutentepippo.github.io/FrequenzaParole-web/#teatro/004) |
| Fumetti, manga e animazione | 60 | [I Simpson](https://nomeutentepippo.github.io/FrequenzaParole-web/#fumetti/028) |

## Come esplorare il catalogo

- Cerca per titolo, autore, artista o una delle otto parole in classifica. I filtri restringono la ricerca a una categoria.
- Apri una figura per leggere la classifica e i conteggi. Seleziona l’immagine per ingrandirla. Usa le frecce della tastiera per spostarti nelle schede ed Esc per chiudere.
- Copia l’indirizzo della scheda per condividerla. Il pulsante **Sorprendimi** sceglie una scheda a caso.

La classifica tiene conto della frequenza nel testo e della rarità nei testi di confronto. Per i repertori musicali conta anche la distribuzione fra composizioni diverse. Nei fumetti, manga e animazione i campioni di citazioni sono parziali e possono includere adattamenti e traduzioni di lavoro. Le schede mostrano separatamente i conteggi osservati e la simulazione di 10.000 occorrenze per titolo. [Leggi il metodo](https://nomeutentepippo.github.io/FrequenzaParole-web/#metodo).

## Esecuzione locale

Questo sito statico contiene il catalogo sintetico, 1.504 anteprime WebP, il codice dell’interfaccia e i caratteri. Si può aprire `index.html` in un browser moderno con JavaScript attivo, anche senza accesso a GitHub. Per usare un server di sviluppo, esegui `python -m http.server 8000 --bind 127.0.0.1` nella radice e apri la porta 8000 sul computer locale.

La pubblicazione su GitHub Pages avviene dalla radice di `main`. Il catalogo è un’istantanea. Le analisi e i testi di partenza rimangono separati dalla pubblicazione.

Caratteri distribuiti con licenza SIL Open Font License 1.1 — [DM Sans](fonts/OFL-dm-sans.txt) e [Instrument Serif](fonts/OFL-instrument.txt).
