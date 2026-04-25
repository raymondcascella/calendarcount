function runDailyUpdate(currentYear) {
  var year = currentYear || new Date().getFullYear();
  var calendarId = Session.getActiveUser().getEmail();
  var tracked = getAllTrackedEvents();

  tracked.forEach(function(item) {
    try {
      var instance = getInstanceForYear(calendarId, item.eventId, year);
      if (!instance) {
        removeTrackedEvent(item.eventId);
        return;
      }
      var count = computeCount(year, item.startYear);
      var newTitle = formatTitle(stripCountSuffix(item.originalTitle), count);
      if (instance.summary !== newTitle) {
        updateEventTitle(calendarId, instance.id, newTitle);
      }
    } catch (e) {
      Logger.log('Error updating event ' + item.eventId + ': ' + e.message);
    }
  });
}

if (typeof module !== 'undefined') {
  module.exports = { runDailyUpdate };
}
