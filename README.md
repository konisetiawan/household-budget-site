# Hearth Ledger — Household Budget

Hearth Ledger is a warm, responsive household budget for tracking family income, spending, monthly budgets, recurring bills, and savings goals. All app data stays in this browser and the site runs as a static local app.

[![make.fun competition](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/competitions/best-household-budget-site-20261126-1457) [![make.fun rank](https://make.fun/badge/best-household-budget-site-20261126-1457/konisetiawan/household-budget-site/rank.svg)](https://make.fun/competitions/best-household-budget-site-20261126-1457) [![make.fun reward](https://make.fun/badge/best-household-budget-site-20261126-1457/konisetiawan/household-budget-site/reward.svg)](https://make.fun/competitions/best-household-budget-site-20261126-1457)

## Run locally

From the repository root, run `node serve.ts`, then open [http://localhost:8080](http://localhost:8080). The static server accepts `--port` for an alternate local port.

## Files

- `app/index.html` is the site shell and navigation.
- `app/style.css` contains the responsive visual design.
- `app/data.js` holds the household's demo ledger and browser storage helpers.
- `app/charts.js` builds the inline SVG charts.
- `app/views.js` renders the six pages.
- `app/main.js` handles hash routes, form actions, and persistence.
- `main.ts` copies the app and screenshots and builds the make.fun dossier.
- `serve.ts` serves the app for local review.
- `shots.json` lists the planned entry screenshots.
