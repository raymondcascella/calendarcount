function computeCount(currentYear, startYear) {
  return currentYear - startYear;
}

function formatTitle(originalTitle, count) {
  return originalTitle + ' (' + count + ')';
}

function stripCountSuffix(title) {
  return title.replace(/ \(\d+\)$/, '');
}

function isValidStartYear(startYear, currentYear) {
  return startYear <= currentYear;
}

if (typeof module !== 'undefined') {
  module.exports = { computeCount, formatTitle, stripCountSuffix, isValidStartYear };
}
