function getBaseEvent(calendarId, baseEventId) {
  return Calendar.Events.get(calendarId, baseEventId);
}

function getInstanceForYear(calendarId, baseEventId, year) {
  var timeMin = new Date(year, 0, 1).toISOString();
  var timeMax = new Date(year, 11, 31, 23, 59, 59).toISOString();
  var response = Calendar.Events.list(calendarId, {
    timeMin: timeMin,
    timeMax: timeMax,
    singleEvents: true,
    orderBy: 'startTime',
  });
  var events = response.items || [];
  for (var i = 0; i < events.length; i++) {
    if (events[i].recurringEventId === baseEventId) {
      return events[i];
    }
  }
  return null;
}

function updateEventTitle(calendarId, instanceEventId, newTitle) {
  Calendar.Events.patch({ summary: newTitle }, calendarId, instanceEventId);
}
