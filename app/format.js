// Number formatting for NationScope. Every formatter is pure: it takes a
// number and returns the string the page shows, with no rounding surprises.

export function fmtInt(n) {
  return Math.round(n).toLocaleString('en-US');
}

export function fmtMillions(n) {
  return `${(n / 1e6).toLocaleString('en-US', { maximumFractionDigits: 1 })} million`;
}

export function fmtBillions(n) {
  return `$${(n / 1e9).toLocaleString('en-US', { maximumFractionDigits: 1 })} billion`;
}

export function fmtTrillions(n) {
  return `$${(n / 1e12).toLocaleString('en-US', { maximumFractionDigits: 2 })} trillion`;
}

// GDP shown the way people say it: trillions above $1T, billions below.
export function fmtGdp(n) {
  return n >= 1e12 ? fmtTrillions(n) : fmtBillions(n);
}

export function fmtDollars(n) {
  return `$${Math.round(n).toLocaleString('en-US')}`;
}

export function fmtYears(n) {
  return `${n.toFixed(1)} years`;
}

export function fmtGrowth(n) {
  const sign = n > 0 ? '+' : '';
  return `${sign}${n.toFixed(1)}%`;
}

export function fmtPct(n, digits = 1) {
  return `${n.toFixed(digits)}%`;
}

export function fmtDensity(n) {
  return `${Math.round(n).toLocaleString('en-US')} per km\u00b2`;
}

export function fmtKm2(n) {
  return `${Math.round(n).toLocaleString('en-US')} km\u00b2`;
}
