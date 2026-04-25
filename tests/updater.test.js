const { runDailyUpdate } = require('../src/updater');

const CALENDAR_ID = 'user@gmail.com';

beforeEach(() => {
  jest.clearAllMocks();
  global.Session.getActiveUser.mockReturnValue({ getEmail: () => CALENDAR_ID });
  global.getAllTrackedEvents = jest.fn();
  global.getInstanceForYear = jest.fn();
  global.removeTrackedEvent = jest.fn();
  global.computeCount = jest.fn();
  global.stripCountSuffix = jest.fn();
  global.formatTitle = jest.fn();
  global.updateEventTitle = jest.fn();
});

test('updates title when it does not match expected', () => {
  global.getAllTrackedEvents.mockReturnValue([
    { eventId: 'abc123', originalTitle: "Dad's Birthday", startYear: 2020 },
  ]);
  global.getInstanceForYear.mockReturnValue({ id: 'inst1', summary: "Dad's Birthday (5)" });
  global.computeCount.mockReturnValue(6);
  global.stripCountSuffix.mockReturnValue("Dad's Birthday");
  global.formatTitle.mockReturnValue("Dad's Birthday (6)");

  runDailyUpdate(2026);

  expect(global.updateEventTitle).toHaveBeenCalledWith(CALENDAR_ID, 'inst1', "Dad's Birthday (6)");
});

test('skips update when title already matches', () => {
  global.getAllTrackedEvents.mockReturnValue([
    { eventId: 'abc123', originalTitle: "Dad's Birthday", startYear: 2020 },
  ]);
  global.getInstanceForYear.mockReturnValue({ id: 'inst1', summary: "Dad's Birthday (6)" });
  global.computeCount.mockReturnValue(6);
  global.stripCountSuffix.mockReturnValue("Dad's Birthday");
  global.formatTitle.mockReturnValue("Dad's Birthday (6)");

  runDailyUpdate(2026);

  expect(global.updateEventTitle).not.toHaveBeenCalled();
});

test('removes event from storage when instance not found', () => {
  global.getAllTrackedEvents.mockReturnValue([
    { eventId: 'abc123', originalTitle: "Dad's Birthday", startYear: 2020 },
  ]);
  global.getInstanceForYear.mockReturnValue(null);

  runDailyUpdate(2026);

  expect(global.removeTrackedEvent).toHaveBeenCalledWith('abc123');
  expect(global.updateEventTitle).not.toHaveBeenCalled();
});

test('continues to next event when Calendar API throws', () => {
  global.getAllTrackedEvents.mockReturnValue([
    { eventId: 'abc123', originalTitle: 'Event A', startYear: 2020 },
    { eventId: 'def456', originalTitle: 'Event B', startYear: 2018 },
  ]);
  global.getInstanceForYear
    .mockImplementationOnce(() => { throw new Error('API error'); })
    .mockReturnValueOnce({ id: 'inst2', summary: 'Event B (7)' });
  global.computeCount.mockReturnValue(8);
  global.stripCountSuffix.mockReturnValue('Event B');
  global.formatTitle.mockReturnValue('Event B (8)');

  runDailyUpdate(2026);

  expect(global.updateEventTitle).toHaveBeenCalledTimes(1);
  expect(global.updateEventTitle).toHaveBeenCalledWith(CALENDAR_ID, 'inst2', 'Event B (8)');
});
