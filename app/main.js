// NationScope router and controls. Hash routes, no framework:
//
//   #/                  home: world totals, chart, ranking table, country cards
//   #/country/<CODE>    one country's page
//   #/compare           side-by-side comparison of up to three countries
//   #/indicators        what each indicator measures
//   #/about             sources and methods
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { byCode } from './data.js';
import { home, countryPage, comparePage, indicatorsPage, aboutPage, missingPage, chartRows, rankRowsHTML, filteredCountries } from './views.js';
import { barChart } from './charts.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.site-nav a')];

const state = {
  metric: 'population',
  sortKey: 'population',
  sortDir: -1,
  query: '',
  compareCodes: ['IND', 'CHN', 'USA'],
  compareMetric: 'population',
};

function setNav(route) {
  for (const a of navLinks) {
    if (a.dataset.nav === route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const countryMatch = hash.match(/^#\/country\/([^/?]+)/);
  let route = 'home';
  if (countryMatch) {
    const code = decodeURIComponent(countryMatch[1]).toUpperCase();
    const found = byCode(code);
    document.title = `${found ? found.name : 'Not found'} · National Statistics | NationScope`;
    app.innerHTML = countryPage(code);
    route = 'home';
  } else if (hash.startsWith('#/compare')) {
    document.title = 'Compare countries | NationScope';
    app.innerHTML = comparePage(state);
    route = 'compare';
  } else if (hash.startsWith('#/indicators')) {
    document.title = 'Indicator guide | NationScope';
    app.innerHTML = indicatorsPage();
    route = 'indicators';
  } else if (hash.startsWith('#/about')) {
    document.title = 'Sources & methods | NationScope';
    app.innerHTML = aboutPage();
    route = 'about';
  } else if (hash === '#/' || hash === '' || hash === '#') {
    document.title = 'NationScope — National Statistics, Clearly Explained';
    app.innerHTML = home(state);
    route = 'home';
  } else {
    document.title = 'Not found | NationScope';
    app.innerHTML = missingPage(hash.replace(/^#\//, ''));
    route = 'home';
  }
  setNav(route);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function refreshRankTable() {
  const body = document.getElementById('rank-body');
  const count = document.getElementById('rank-count');
  if (!body) return;
  body.innerHTML = rankRowsHTML(state.query, state.sortKey, state.sortDir);
  if (count) {
    const n = filteredCountries(state.query, state.sortKey, state.sortDir).length;
    count.textContent = `${n} of 10 countries`;
  }
}

function refreshHomeChart() {
  const slot = document.getElementById('chart-slot');
  if (!slot) return;
  const { rows, max } = chartRows(state.metric);
  slot.innerHTML = barChart(rows, max);
}

// One delegated click handler for the buttons the pages render.
document.addEventListener('click', (event) => {
  const metricBtn = event.target.closest('[data-metric]');
  if (metricBtn) {
    state.metric = metricBtn.dataset.metric;
    for (const b of document.querySelectorAll('[data-metric]')) {
      b.setAttribute('aria-pressed', String(b === metricBtn));
    }
    refreshHomeChart();
    return;
  }
  const sortBtn = event.target.closest('[data-sort]');
  if (sortBtn) {
    const key = sortBtn.dataset.sort;
    if (state.sortKey === key) state.sortDir = -state.sortDir;
    else {
      state.sortKey = key;
      state.sortDir = -1;
    }
    // Re-render the header arrows, then the rows.
    render();
    const search = document.getElementById('country-search');
    if (search) search.focus();
    return;
  }
  const cmpMetricBtn = event.target.closest('[data-compare-metric]');
  if (cmpMetricBtn) {
    state.compareMetric = cmpMetricBtn.dataset.compareMetric;
    render();
  }
});

// Search and compare selectors re-render only what they change.
document.addEventListener('input', (event) => {
  if (event.target.id === 'country-search') {
    state.query = event.target.value;
    refreshRankTable();
  }
});

document.addEventListener('change', (event) => {
  const slot = event.target.closest('[data-compare-slot]');
  if (slot) {
    state.compareCodes[Number(slot.dataset.compareSlot)] = slot.value;
    render();
  }
});

window.addEventListener('hashchange', render);
render();
