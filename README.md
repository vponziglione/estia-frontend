# Estia frontend

Interfaccia web di **Estia**, un CRM pensato per le agenzie immobiliari
indipendenti: gestione di contatti, immobili e trattative, matching
automatico tra clienti e immobili, calendario degli appuntamenti.

Il backend (API REST) si trova nel repository
[estia-backend](https://github.com/vponziglione/estia-backend).

## Anteprima

![Dashboard](docs/dashboard.png)

<p>
  <img src="docs/Calendario 7.png" alt="Calendario" width="49%">
  <img src="docs/Matching 6.png" alt="Matching" width="49%">
</p>

## Funzionalità

- **Autenticazione** con JWT: login, rotte protette da guard, token allegato
  automaticamente a ogni richiesta e ritorno al login quando la sessione scade
- **Dashboard** con statistiche reali, trattative più recenti e pannelli
  rapidi per contatti e immobili con ricerca in tempo reale
- **Contatti e immobili**: lista, dettaglio, creazione, modifica e
  disattivazione, con avvisi sui possibili doppioni
- **Trattative** con stati di avanzamento (lead, visita fissata, offerta,
  chiusa) modificabili direttamente dalla lista
- **Matching**: dato un contatto, mostra gli immobili compatibili per budget,
  zona e tipologia
- **Calendario** mensile per creare ed eliminare appuntamenti
- **Permessi per ruolo**: le azioni riservate all'admin di agenzia (ad esempio
  l'eliminazione) sono visibili solo a chi può eseguirle

## Stack

Angular · TypeScript · componenti standalone · signal (change detection
zoneless) · Angular Router con lazy loading · HttpClient con interceptor
funzionali · CSS con custom properties

## Requisiti

- [Node.js](https://nodejs.org) (versione LTS)
- Angular CLI: `npm install -g @angular/cli`
- Il backend in esecuzione su `http://localhost:8080`

## Avvio in locale

```bash
git clone https://github.com/vponziglione/estia-frontend.git
cd estia-frontend
npm install
ng serve
```

L'applicazione è raggiungibile su `http://localhost:4200`.

L'indirizzo del backend si configura in `src/environments/environment.ts`:

```ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};
```

### Primo accesso

Non esiste una pagina di registrazione: il primo utente si crea con una
chiamata all'API del backend (`POST /api/auth/registrazione`, con nome, email
e password). Per renderlo admin di agenzia, imposta il ruolo
`ADMIN_AGENZIA` direttamente sul database.

## Struttura del progetto

```
src/app/
├── core/
│   ├── guards/         # protezione delle rotte private
│   ├── interceptors/   # token JWT e gestione sessione scaduta
│   ├── layout/         # sidebar e area contenuti
│   ├── models/         # interfacce TypeScript (Contatto, Immobile, ...)
│   └── services/       # chiamate HTTP verso le API
└── features/
    ├── auth/           # login
    ├── dashboard/
    ├── contatti/
    ├── immobili/
    ├── trattative/
    ├── matching/
    └── calendario/
```

## Scelte tecniche

- **Struttura per feature**: ogni sezione ha i propri componenti; ciò che è
  trasversale (autenticazione, modelli, layout) sta in `core/`
- **Signal e change detection zoneless**: lo stato dei componenti è reattivo
  senza dipendere da Zone.js
- **Lazy loading**: ogni pagina viene scaricata solo quando serve
- **Design tokens**: colori e raggi sono variabili CSS centralizzate in
  `styles.css`, così la palette del brand si cambia in un punto solo
- **Icone SVG inline** che ereditano il colore del testo, senza librerie esterne
