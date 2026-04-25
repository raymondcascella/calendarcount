const { computeCount, formatTitle, stripCountSuffix, isValidStartYear } = require('../src/utils');

describe('computeCount', () => {
  test('start year equals current year returns 0', () => {
    expect(computeCount(2026, 2026)).toBe(0);
  });
  test('6 years after start year returns 6', () => {
    expect(computeCount(2026, 2020)).toBe(6);
  });
  test('1 year after start year returns 1', () => {
    expect(computeCount(2021, 2020)).toBe(1);
  });
});

describe('formatTitle', () => {
  test('appends count in parentheses', () => {
    expect(formatTitle("Dad's Birthday", 6)).toBe("Dad's Birthday (6)");
  });
  test('count of 0 shows (0)', () => {
    expect(formatTitle('Anniversary', 0)).toBe('Anniversary (0)');
  });
});

describe('stripCountSuffix', () => {
  test('removes (##) suffix', () => {
    expect(stripCountSuffix("Dad's Birthday (6)")).toBe("Dad's Birthday");
  });
  test('no suffix returns title unchanged', () => {
    expect(stripCountSuffix("Dad's Birthday")).toBe("Dad's Birthday");
  });
  test('removes multi-digit count', () => {
    expect(stripCountSuffix('Event (16)')).toBe('Event');
  });
  test('does not strip non-numeric parentheses', () => {
    expect(stripCountSuffix('Event (Annual)')).toBe('Event (Annual)');
  });
});

describe('isValidStartYear', () => {
  test('start year equal to current year is valid', () => {
    expect(isValidStartYear(2026, 2026)).toBe(true);
  });
  test('start year before current year is valid', () => {
    expect(isValidStartYear(2020, 2026)).toBe(true);
  });
  test('start year after current year is invalid', () => {
    expect(isValidStartYear(2027, 2026)).toBe(false);
  });
});
