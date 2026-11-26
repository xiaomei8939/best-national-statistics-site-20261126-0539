# NationScope — National Statistics, Clearly Explained

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/xiaomei8939/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/xiaomei8939/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

A static site about the world's ten most populous countries: population, GDP,
GDP per capita, GDP growth, life expectancy and density, with every figure
sourced and dated. Built for make.fun's "Make the best national statistics site"
bounty (best-national-statistics-site-20261126-0539).

## What it is

- **Home (`#/`):** world totals, three findings, a rankable bar chart (population /
  GDP / GDP per capita / life expectancy), a sortable, searchable ranking table,
  and a card for each country.
- **Country page (`#/country/<CODE>`):** six headline statistics with world
  comparisons, life-expectancy and GDP-per-capita charts against the world
  average, a full indicator table with source series codes, and prev/next
  navigation by population.
- **Compare (`#/compare`):** any three countries side by side, with a chart and a
  full table; the highest value in each row is highlighted.
- **Indicators (`#/indicators`):** what each of the six indicators actually
  measures, its unit, year and World Bank series code.
- **Sources & methods (`#/about`):** where the numbers come from, how they were
  chosen, and what the site deliberately leaves out.

## Data

All figures are World Bank World Development Indicators (CC BY 4.0), retrieved
from the World Bank API on 26 November 2026. Population, GDP, GDP per capita,
GDP growth and land area are 2024; life expectancy is 2023, the latest year the
Bank publishes for it. Density and world shares are computed from those series
and labelled as computed.

## Run it

No build step, no network requests. Serve `app/` with any static server:

```sh
cd app && python3 -m http.server 8080
```

then open http://localhost:8080. The hand-in program at the repository root
copies `app/` and `screenshots/` to `/output` and writes `dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see LICENSE.
