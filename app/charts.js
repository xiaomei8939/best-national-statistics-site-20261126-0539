// Hand-drawn SVG charts for NationScope. No chart library: each chart is a
// plain SVG string built from the numbers, so it renders with no network
// request and scales to any screen through its viewBox.

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// A horizontal bar chart. rows: [{ label, value, display, href? }],
// sorted largest first by the caller. maxValue scales the longest bar.
export function barChart(rows, maxValue, { width = 920, rowH = 44, labelW = 130 } = {}) {
  const valueW = 130;
  const plotW = width - labelW - valueW - 16;
  const height = rows.length * rowH + 8;
  const bars = rows
    .map((r, i) => {
      const y = 8 + i * rowH;
      const w = Math.max(2, (r.value / maxValue) * plotW);
      const label = `<text class="bar-label" x="0" y="${y + 19}">${escape(r.label)}</text>`;
      const bar = `<rect class="bar-track" x="${labelW}" y="${y + 4}" width="${plotW}" height="24" rx="4"></rect>
      <rect class="bar-fill${i === 0 ? ' top' : ''}" x="${labelW}" y="${y + 4}" width="${w.toFixed(1)}" height="24" rx="4"></rect>`;
      const value = `<text class="bar-value" x="${labelW + plotW + 10}" y="${y + 19}">${escape(r.display)}</text>`;
      const inner = `${label}${bar}${value}`;
      return r.href
        ? `<a href="${escape(r.href)}" aria-label="${escape(r.label)}: ${escape(r.display)}">${inner}</a>`
        : inner;
    })
    .join('\n');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart of ${escape(rows[0]?.label ?? '')} and others">${bars}</svg>`;
}

// A single comparison bar: the country's value against the world average,
// drawn as two labelled bars on a shared scale.
export function vsWorldBars(label, value, worldValue, format) {
  const max = Math.max(value, worldValue) * 1.08;
  const rows = [
    { label: 'This country', value, display: format(value) },
    { label: 'World average', value: worldValue, display: format(worldValue) },
  ];
  const width = 920;
  const labelW = 130;
  const valueW = 130;
  const plotW = width - labelW - valueW - 16;
  const rowH = 44;
  const height = rows.length * rowH + 8;
  const bars = rows
    .map((r, i) => {
      const y = 8 + i * rowH;
      const w = Math.max(2, (r.value / max) * plotW);
      return `<text class="bar-label" x="0" y="${y + 19}">${escape(r.label)}</text>
      <rect class="bar-track" x="${labelW}" y="${y + 4}" width="${plotW}" height="24" rx="4"></rect>
      <rect class="bar-fill${i === 0 ? ' top' : ''}" x="${labelW}" y="${y + 4}" width="${w.toFixed(1)}" height="24" rx="4"></rect>
      <text class="bar-value" x="${labelW + plotW + 10}" y="${y + 19}">${escape(r.display)}</text>`;
    })
    .join('\n');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escape(label)} compared with the world average">${bars}</svg>`;
}
