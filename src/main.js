function onCalendarEventOpen(e) {
  return buildEventCard(e);
}

function onHomepage() {
  return CardService.newCardBuilder()
    .setHeader(CardService.newCardHeader().setTitle('Calendar Count'))
    .addSection(
      CardService.newCardSection().addWidget(
        CardService.newTextParagraph().setText(
          'Open a repeating calendar event to start tracking its yearly count.'
        )
      )
    )
    .build();
}

function onSaveSettings(e) {
  var calendarId = e.parameters.calendarId;
  var baseEventId = e.parameters.baseEventId;
  var originalTitle = e.parameters.originalTitle;
  var isTracked = e.formInput.isTracked === 'true';
  var startYear = parseInt(e.formInput.startYear, 10);

  if (!isTracked) {
    removeTrackedEvent(baseEventId);
    removeDailyTriggerIfEmpty();
    return CardService.newActionResponseBuilder()
      .setNotification(CardService.newNotification().setText('Tracking removed.'))
      .build();
  }

  var currentYear = new Date().getFullYear();
  if (!isValidStartYear(startYear, currentYear)) {
    return CardService.newActionResponseBuilder()
      .setNotification(
        CardService.newNotification().setText('Start year cannot be in the future.')
      )
      .build();
  }

  var saved = saveTrackedEvent(baseEventId, originalTitle, startYear);
  if (!saved) {
    return CardService.newActionResponseBuilder()
      .setStateChanged(true)
      .setNavigation(
        CardService.newNavigation().updateCard(buildStorageFullCard())
      )
      .build();
  }

  ensureDailyTriggerExists();

  return CardService.newActionResponseBuilder()
    .setNotification(CardService.newNotification().setText('Saved.'))
    .build();
}

function dailyUpdate() {
  runDailyUpdate(new Date().getFullYear());
}
