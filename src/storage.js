function getTrackedEvent(eventId) {
  var raw = PropertiesService.getUserProperties().getProperty(eventId);
  return raw ? JSON.parse(raw) : null;
}

function saveTrackedEvent(eventId, originalTitle, startYear) {
  try {
    PropertiesService.getUserProperties().setProperty(
      eventId,
      JSON.stringify({ originalTitle: originalTitle, startYear: startYear })
    );
    return true;
  } catch (e) {
    Logger.log('Storage error: ' + e.message);
    return false;
  }
}

function removeTrackedEvent(eventId) {
  PropertiesService.getUserProperties().deleteProperty(eventId);
}

function getAllTrackedEvents() {
  var props = PropertiesService.getUserProperties().getProperties();
  return Object.keys(props).map(function(eventId) {
    var data = JSON.parse(props[eventId]);
    return { eventId: eventId, originalTitle: data.originalTitle, startYear: data.startYear };
  });
}

if (typeof module !== 'undefined') {
  module.exports = { getTrackedEvent, saveTrackedEvent, removeTrackedEvent, getAllTrackedEvents };
}
