function toCents(value) {
  return Math.round(value * 100);
}

function fromCents(value) {
  return value / 100;
}

function hasAtMostTwoDecimals(value) {
  const scaled = value * 100;
  const tolerance = Number.EPSILON * Math.max(1, Math.abs(scaled)) * 2;
  return Math.abs(scaled - Math.round(scaled)) <= tolerance;
}

module.exports = { toCents, fromCents, hasAtMostTwoDecimals };
