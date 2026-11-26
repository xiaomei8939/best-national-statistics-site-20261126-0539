// Page templates for NationScope. Each function returns the HTML for one
// route; main.js puts it on screen and wires up the controls inside it.

import { COUNTRIES, INDICATORS, WORLD, byCode, densityOf, shareOfWorldPopulation, shareOfWorldGdp } from './data.js';
import { fmtInt, fmtMillions, fmtGdp, fmtDollars, fmtYears, fmtGrowth, fmtPct, fmtDensity, fmtKm2 } from './format.js';
import { barChart, vsWorldBars } from './charts.js';

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const METRICS = {
  population: { label: 'Population', value: (c) => c.population, display: (c) => fmtMillions(c.population) },
  gdp: { label: 'GDP', value: (c) => c.gdp, display: (c) => fmtGdp(c.gdp) },
  gdpPerCapita: { label: 'GDP per capita', value: (c) => c.gdpPerCapita, display: (c) => fmtDollars(c.gdpPerCapita) },
  lifeExpectancy: { label: 'Life expectancy', value: (c) => c.lifeExpectancy, display: (c) => fmtYears(c.lifeExpectancy) },
};

const SORTS = {
  population: { label: 'Population', value: (c) => c.population },
  gdp: { label: 'GDP', value: (c) => c.gdp },
  gdpPerCapita: { label: 'GDP per capita', value: (c) => c.gdpPerCapita },
  gdpGrowth: { label: 'GDP growth', value: (c) => c.gdpGrowth },
  lifeExpectancy: { label: 'Life expectancy', value: (c) => c.lifeExpectancy },
  density: { label: 'Density', value: (c) => densityOf(c) },
};

export function chartRows(metricKey) {
  const m = METRICS[metricKey];
  const sorted = [...COUNTRIES].sort((a, b) => m.value(b) - m.value(a));
  return {
    rows: sorted.map((c) => ({
      label: c.name, value: m.value(c), display: m.display(c),
      href: `#/country/${c.code}`,
    })),
    max: m.value(sorted[0]),
  };
}

export function filteredCountries(query, sortKey, dir) {
  const q = query.trim().toLowerCase();
  const list = COUNTRIES.filter(
    (c) =>
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.capital.toLowerCase().includes(q) ||
      c.region.toLowerCase().includes(q),
  );
  const s = SORTS[sortKey] ?? SORTS.population;
  list.sort((a, b) => (s.value(a) - s.value(b)) * dir);
  return list;
}

export function rankRowsHTML(query, sortKey, dir) {
  const list = filteredCountries(query, sortKey, dir);
  if (list.length === 0) {
    return `<tr><td colspan="8">No country matches \u201c${escape(query)}\u201d. Try a name, a capital or a region, e.g. \u201cAsia\u201d.</td></tr>`;
  }
  return list
    .map((c, i) => {
      const growthClass = c.gdpGrowth >= 0 ? 'pos' : 'neg';
      return `<tr>
  <td>${i + 1}</td>
  <td><a class="country-link" href="#/country/${c.code}">${escape(c.name)}</a></td>
  <td>${fmtMillions(c.population)}</td>
  <td>${fmtGdp(c.gdp)}</td>
  <td>${fmtDollars(c.gdpPerCapita)}</td>
  <td class="${growthClass}">${fmtGrowth(c.gdpGrowth)}</td>
  <td>${fmtYears(c.lifeExpectancy)}</td>
  <td>${fmtDensity(densityOf(c))}</td>
</tr>`;
    })
    .join('');
}

export function home(state) {
  const { rows, max } = chartRows(state.metric);
  const metricButtons = Object.entries(METRICS)
    .map(
      ([key, m]) =>
        `<button type="button" data-metric="${key}" aria-pressed="${state.metric === key}">${m.label}</button>`,
    )
    .join('');
  const sortHeaders = Object.entries(SORTS)
    .map(
      ([key, s]) =>
        `<th><button type="button" data-sort="${key}">${s.label}${state.sortKey === key ? (state.sortDir === -1 ? ' \u25bc' : ' \u25b2') : ''}</button></th>`,
    )
    .join('');
  const cards = COUNTRIES.map(
    (c) => `<a class="card country-card" href="#/country/${c.code}">
  <h3>${escape(c.name)}<span class="code">${c.code}</span></h3>
  <p>${escape(c.note)}</p>
  <div class="stats">
    <span>Pop. <b>${fmtMillions(c.population)}</b></span>
    <span>GDP <b>${fmtGdp(c.gdp)}</b></span>
    <span>Lives to <b>${fmtYears(c.lifeExpectancy)}</b></span>
  </div>
</a>`,
  ).join('');
  return `
<section class="hero">
  <p class="eyebrow">Ten countries · World Bank open data · 2024</p>
  <h1>How big is a country, really?</h1>
  <p>Population, money and everyday life in numbers — for the ten most populous countries on earth,
  holding 56% of humanity between them. Every figure names its source and its year.</p>
  <div class="world-totals">
    <div class="world-total"><div class="num">8.14<em>bn</em></div><div class="lbl">people on earth, 2024</div></div>
    <div class="world-total"><div class="num">$111.7<em>tn</em></div><div class="lbl">world GDP, 2024</div></div>
    <div class="world-total"><div class="num">73.3 <em>yrs</em></div><div class="lbl">world life expectancy, 2023</div></div>
    <div class="world-total"><div class="num">4.6<em>bn</em></div><div class="lbl">people in these ten countries</div></div>
  </div>
</section>

<section class="findings">
  <h2>Three things the numbers say</h2>
  <div class="grid-3">
    <div class="card finding">
      <div class="big">India 1.45bn, China 1.41bn</div>
      <p>Two countries hold more than one in three people alive. The third, the United States, holds one in twenty-four.</p>
    </div>
    <div class="card finding">
      <div class="big">$86,170 vs $1,084</div>
      <p>GDP per person runs 79-fold across the ten — the widest gap of any indicator on this site. Population size and wealth are different stories.</p>
    </div>
    <div class="card finding">
      <div class="big">84.0 vs 54.5 years</div>
      <p>A newborn in Japan can expect almost thirty more years than one in Nigeria. Life expectancy is where the ten diverge most humanly.</p>
    </div>
  </div>
</section>

<section class="chart-block">
  <div class="chart-head">
    <h2>Rank the ten countries</h2>
    <div class="metric-switch" role="group" aria-label="Choose what the chart ranks by">${metricButtons}</div>
  </div>
  <div class="chart-wrap" id="chart-slot">${barChart(rows, max)}</div>
  <p class="source-line">Tap a bar to open that country. Source: World Bank, World Development Indicators, 2024 (life expectancy 2023).</p>
</section>

<section>
  <h2>All ten, side by side</h2>
  <div class="table-tools">
    <label for="country-search" class="note">Search</label>
    <input id="country-search" class="search-box" type="search" placeholder="Search a country, capital or region…" value="${escape(state.query)}" aria-label="Search countries">
    <span class="note" id="rank-count">${filteredCountries(state.query, state.sortKey, state.sortDir).length} of 10 countries</span>
  </div>
  <div class="table-scroll">
    <table class="rank">
      <caption>Tap a column heading to sort. Population and GDP are 2024; life expectancy is 2023.</caption>
      <thead><tr><th>#</th><th>Country</th>${sortHeaders}</tr></thead>
      <tbody id="rank-body">${rankRowsHTML(state.query, state.sortKey, state.sortDir)}</tbody>
    </table>
  </div>
  <p class="source-line">Source: World Bank, World Development Indicators (SP.POP.TOTL, NY.GDP.MKTP.CD, NY.GDP.PCAP.CD, NY.GDP.MKTP.KD.ZG, SP.DYN.LE00.IN). Retrieved 26 November 2026.</p>
</section>

<section>
  <h2>Browse by country</h2>
  <div class="country-grid">${cards}</div>
</section>`;
}

function statCard(label, value, sub, vsHtml) {
  return `<div class="stat">
  <div class="k">${label}</div>
  <div class="v">${value}</div>
  <div class="s">${sub}</div>
  ${vsHtml ?? ''}
</div>`;
}

export function countryPage(code) {
  const c = byCode(code);
  if (!c) return missingPage(`country/${escape(code)}`);
  const rank = COUNTRIES.indexOf(c) + 1;
  const prev = COUNTRIES[rank - 2];
  const next = COUNTRIES[rank];
  const density = densityOf(c);
  const worldGdpPc = WORLD.gdp2024 / WORLD.population2024;
  return `
<p class="crumb"><a href="#/">&larr; All ten countries</a> · ${escape(c.region)}</p>
<p class="eyebrow">Country ${rank} of 10 by population</p>
<h1>${escape(c.name)}</h1>
<p class="lede">${escape(c.note)} Capital: ${escape(c.capital)}. Figures below are the latest the World Bank publishes: 2024, except life expectancy (2023).</p>

<div class="stat-grid">
  ${statCard('Population · 2024', fmtMillions(c.population), `${fmtInt(c.population)} people — ${fmtPct(shareOfWorldPopulation(c))} of humanity`,
    `<div class="vs">Share of world population</div><div class="vs-bar"><i style="width:${Math.min(100, shareOfWorldPopulation(c) * 3).toFixed(1)}%"></i></div>`)}
  ${statCard('GDP · 2024', fmtGdp(c.gdp), `${fmtPct(shareOfWorldGdp(c))} of world GDP ($111.7 trillion)`,
    `<div class="vs">Share of world GDP</div><div class="vs-bar"><i class="amber" style="width:${Math.min(100, shareOfWorldGdp(c) * 3).toFixed(1)}%"></i></div>`)}
  ${statCard('GDP per capita · 2024', fmtDollars(c.gdpPerCapita), `World average: ${fmtDollars(worldGdpPc)}`,
    `<div class="vs">${c.gdpPerCapita >= worldGdpPc ? `${fmtPct(((c.gdpPerCapita / worldGdpPc - 1) * 100), 0)} above` : `${fmtPct(((1 - c.gdpPerCapita / worldGdpPc) * 100), 0)} below`} the world average</div><div class="vs-bar"><i style="width:${Math.min(100, (c.gdpPerCapita / worldGdpPc) * 50).toFixed(1)}%"></i></div>`)}
  ${statCard('GDP growth · 2024', fmtGrowth(c.gdpGrowth), c.gdpGrowth >= 0 ? 'The economy grew in real terms.' : 'The economy shrank in real terms.')}
  ${statCard('Life expectancy · 2023', fmtYears(c.lifeExpectancy), `World average: ${fmtYears(WORLD.lifeExpectancy2023)}`,
    `<div class="vs">${c.lifeExpectancy >= WORLD.lifeExpectancy2023 ? `${(c.lifeExpectancy - WORLD.lifeExpectancy2023).toFixed(1)} years above` : `${(WORLD.lifeExpectancy2023 - c.lifeExpectancy).toFixed(1)} years below`} the world average</div>`)}
  ${statCard('Density · 2024', fmtDensity(density), `Land area: ${fmtKm2(c.landAreaKm2)}`)}
</div>

<section>
  <h2>Life expectancy against the world</h2>
  ${vsWorldBars('Life expectancy at birth', c.lifeExpectancy, WORLD.lifeExpectancy2023, fmtYears)}
  <p class="source-line">World Bank SP.DYN.LE00.IN, 2023. A newborn in ${escape(c.name)} can expect ${fmtYears(c.lifeExpectancy)}; the world average is ${fmtYears(WORLD.lifeExpectancy2023)}.</p>
</section>

<section>
  <h2>GDP per person against the world</h2>
  ${vsWorldBars('GDP per capita', c.gdpPerCapita, worldGdpPc, fmtDollars)}
  <p class="source-line">World Bank NY.GDP.PCAP.CD, 2024. World average ${fmtDollars(worldGdpPc)} per person.</p>
</section>

<section>
  <h2>Every indicator, with its source</h2>
  <div class="table-scroll">
    <table class="facts">
      <thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source series</th></tr></thead>
      <tbody>
        <tr><th>Population</th><td class="num">${fmtInt(c.population)}</td><td>2024</td><td>World Bank SP.POP.TOTL</td></tr>
        <tr><th>GDP</th><td class="num">${fmtGdp(c.gdp)} (${fmtInt(c.gdp)} US$)</td><td>2024</td><td>World Bank NY.GDP.MKTP.CD</td></tr>
        <tr><th>GDP per capita</th><td class="num">${fmtDollars(c.gdpPerCapita)}</td><td>2024</td><td>World Bank NY.GDP.PCAP.CD</td></tr>
        <tr><th>GDP growth</th><td class="num">${fmtGrowth(c.gdpGrowth)}</td><td>2024</td><td>World Bank NY.GDP.MKTP.KD.ZG</td></tr>
        <tr><th>Life expectancy at birth</th><td class="num">${fmtYears(c.lifeExpectancy)}</td><td>2023</td><td>World Bank SP.DYN.LE00.IN</td></tr>
        <tr><th>Land area</th><td class="num">${fmtKm2(c.landAreaKm2)}</td><td>2024</td><td>World Bank AG.LND.TOTL.K2</td></tr>
        <tr><th>Population density</th><td class="num">${fmtDensity(density)}</td><td>2024</td><td>Computed: population / land area</td></tr>
      </tbody>
    </table>
  </div>
  <p class="source-line">All figures: World Bank, World Development Indicators (CC BY 4.0), retrieved 26 November 2026. The Bank revises past values; the year shown is the reference year of each figure.</p>
</section>

<nav class="pager" aria-label="Neighbouring countries by population">
  ${prev ? `<a href="#/country/${prev.code}"><span class="dir">&larr; Larger population</span><br><span class="name">${escape(prev.name)}</span> · ${fmtMillions(prev.population)}</a>` : '<span></span>'}
  ${next ? `<a href="#/country/${next.code}"><span class="dir">Smaller population &rarr;</span><br><span class="name">${escape(next.name)}</span> · ${fmtMillions(next.population)}</a>` : '<span></span>'}
</nav>`;
}

export function comparePage(state) {
  const picked = state.compareCodes.map((code) => byCode(code)).filter(Boolean);
  const m = METRICS[state.compareMetric];
  const rows = [...picked].sort((a, b) => m.value(b) - m.value(a));
  const max = m.value(rows[0]);
  const metricButtons = Object.entries(METRICS)
    .map(
      ([key, mm]) =>
        `<button type="button" data-compare-metric="${key}" aria-pressed="${state.compareMetric === key}">${mm.label}</button>`,
    )
    .join('');
  const selects = [0, 1, 2]
    .map(
      (i) => `<div>
  <label for="cmp-${i}">Country ${['A', 'B', 'C'][i]}</label>
  <select id="cmp-${i}" data-compare-slot="${i}">
    ${COUNTRIES.map((c) => `<option value="${c.code}"${picked[i]?.code === c.code ? ' selected' : ''}>${escape(c.name)}</option>`).join('')}
  </select>
</div>`,
    )
    .join('');
  const bestOf = (fn) => {
    const vals = picked.map(fn);
    return Math.max(...vals);
  };
  const cell = (fn, format, highlight = true) =>
    picked
      .map((c) => {
        const v = fn(c);
        const isBest = highlight && v === bestOf(fn);
        return `<td${isBest ? ' class="best"' : ''}>${format(v)}</td>`;
      })
      .join('');
  return `
<p class="eyebrow">Compare</p>
<h1>Put countries side by side</h1>
<p class="lede">Pick up to three countries and one measure. The highest value in each row is highlighted —
for population, output and longevity, highest is simply largest, not better.</p>
<div class="compare-controls">${selects}</div>
<div class="chart-block">
  <div class="chart-head">
    <h2>${m.label}, compared</h2>
    <div class="metric-switch" role="group" aria-label="Choose the compared measure">${metricButtons}</div>
  </div>
  <div class="chart-wrap" id="compare-chart">${barChart(
    rows.map((c) => ({ label: c.name, value: m.value(c), display: m.display(c), href: `#/country/${c.code}` })),
    max,
  )}</div>
</div>
<section>
  <h2>The full table</h2>
  <div class="compare-table-wrap">
    <table class="compare">
      <thead><tr><th>Indicator</th>${picked.map((c) => `<th><a href="#/country/${c.code}">${escape(c.name)}</a></th>`).join('')}</tr></thead>
      <tbody>
        <tr><th>Population (2024)</th>${cell((c) => c.population, fmtMillions)}</tr>
        <tr><th>Share of world population</th>${cell((c) => shareOfWorldPopulation(c), (v) => fmtPct(v))}</tr>
        <tr><th>GDP (2024)</th>${cell((c) => c.gdp, fmtGdp)}</tr>
        <tr><th>GDP per capita (2024)</th>${cell((c) => c.gdpPerCapita, fmtDollars)}</tr>
        <tr><th>GDP growth (2024)</th>${cell((c) => c.gdpGrowth, fmtGrowth)}</tr>
        <tr><th>Life expectancy (2023)</th>${cell((c) => c.lifeExpectancy, fmtYears)}</tr>
        <tr><th>Land area (2024)</th>${cell((c) => c.landAreaKm2, fmtKm2, false)}</tr>
        <tr><th>Population density (2024)</th>${cell((c) => densityOf(c), fmtDensity, false)}</tr>
      </tbody>
    </table>
  </div>
  <p class="source-line">Source: World Bank, World Development Indicators. Population, GDP, GDP per capita, growth and land area are 2024; life expectancy is 2023.</p>
</section>
<p><a class="card" style="display:block; text-decoration:none;" href="#/indicators">What does each indicator actually measure? &rarr; Read the indicator guide</a></p>`;
}

export function indicatorsPage() {
  const cards = INDICATORS.map(
    (ind) => `<article class="card">
  <h3>${escape(ind.name)}</h3>
  <p class="meta">${escape(ind.unit)} · latest year ${ind.year} · World Bank series ${escape(ind.series)}</p>
  <p>${escape(ind.what)}</p>
  <p><strong>Watch for:</strong> ${escape(ind.watch)}</p>
</article>`,
  ).join('');
  return `
<p class="eyebrow">Indicator guide</p>
<h1>What each number actually measures</h1>
<p class="lede">A statistic is only useful if you know what went into it. These six are the whole vocabulary
of this site — every page uses them, and nothing else.</p>
<div class="glossary">${cards}</div>
<blockquote class="callout">GDP per capita is the most misread number here. It divides a country's output by its people;
it is not the average income, and in countries with big gaps between rich and poor it says little about a typical household.</blockquote>
<p><a href="#/about">How the numbers are chosen, and what this site leaves out &rarr;</a></p>`;
}

export function aboutPage() {
  return `
<p class="eyebrow">Sources &amp; methods</p>
<h1>Where the numbers come from</h1>
<p class="lede">Every figure on this site comes from one place: the World Bank's World Development Indicators,
an open dataset (CC BY 4.0) compiled from national statistical offices and the United Nations.</p>

<h2>How a figure gets onto this site</h2>
<ol class="steps">
  <li><strong>Pick the question first.</strong> This site answers three: how many people, how much output, how long do they live. Six indicators cover them; nothing else is added for decoration.</li>
  <li><strong>Take the latest published year.</strong> Population, GDP, GDP per capita, growth and land area are 2024. Life expectancy is 2023, the latest year the Bank publishes for it.</li>
  <li><strong>Use one vintage.</strong> All figures were retrieved from the World Bank API on 26 November 2026, so the ten countries are compared on the same revision of the data.</li>
  <li><strong>Compute nothing hidden.</strong> The only derived numbers are density (population / land area) and shares of the world total, and both are labelled as computed.</li>
  <li><strong>Show the year and the series code with every figure,</strong> so anyone can check it against the Bank's own data pages.</li>
</ol>

<h2>What this site leaves out — on purpose</h2>
<p>Ten countries cannot stand for the world. Small countries, and whole regions, are missing; a country
can be typical in one indicator and extreme in another. GDP is converted at market exchange rates, so a
currency swing can move a country's dollar GDP without anything changing on the ground — Japan's dollar GDP
fell between 2021 and 2024 mostly because the yen weakened. And national averages hide the gaps inside a
country: no figure here says anything about inequality, or about any region or group within a country.</p>

<h2>How to cite this site</h2>
<p>NationScope (2026). Figures from World Bank, World Development Indicators, retrieved 26 November 2026.
Series: SP.POP.TOTL, NY.GDP.MKTP.CD, NY.GDP.PCAP.CD, NY.GDP.MKTP.KD.ZG, SP.DYN.LE00.IN, AG.LND.TOTL.K2.</p>

<h2>Corrections</h2>
<p>The World Bank revises past values as countries restate their data. If a figure here disagrees with the
Bank's current page, the Bank's page is right — this site is a snapshot of the 26 November 2026 vintage.</p>`;
}

export function missingPage(what) {
  return `
<h1>Not found</h1>
<p class="lede">There is nothing at \u201c${escape(what)}\u201d on this site.</p>
<p><a href="#/">&larr; Back to all ten countries</a> · <a href="#/compare">Compare countries</a> · <a href="#/indicators">Indicator guide</a></p>`;
}
