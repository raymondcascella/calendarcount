var TRIGGER_HANDLER = 'dailyUpdate';

function ensureDailyTriggerExists() {
  var triggers = ScriptApp.getProjectTriggers();
  var exists = triggers.some(function(t) {
    return t.getHandlerFunction() === TRIGGER_HANDLER;
  });
  if (!exists) {
    ScriptApp.newTrigger(TRIGGER_HANDLER)
      .timeBased()
      .everyDays(1)
      .atHour(6)
      .create();
  }
}

function removeDailyTriggerIfEmpty() {
  if (getAllTrackedEvents().length > 0) return;
  var triggers = ScriptApp.getProjectTriggers();
  triggers
    .filter(function(t) { return t.getHandlerFunction() === TRIGGER_HANDLER; })
    .forEach(function(t) { ScriptApp.deleteTrigger(t); });
}
