function buildEventCard(e) {
  var calendarId = e.calendar.calendarId;
  var baseEventId = e.calendar.recurringEventId;
  var builder = CardService.newCardBuilder().setHeader(
    CardService.newCardHeader().setTitle('Calendar Count')
  );

  if (!baseEventId) {
    builder.addSection(
      CardService.newCardSection().addWidget(
        CardService.newTextParagraph().setText('This event does not repeat.')
      )
    );
    return builder.build();
  }

  var tracked = getTrackedEvent(baseEventId);
  var isTracked = !!tracked;

  var defaultStartYear = new Date().getFullYear();
  try {
    var baseEvent = getBaseEvent(calendarId, baseEventId);
    var startDate = baseEvent.start.date || baseEvent.start.dateTime;
    defaultStartYear = new Date(startDate).getFullYear();
  } catch (err) {
    Logger.log('Could not fetch base event start year: ' + err.message);
  }

  var startYear = tracked ? tracked.startYear : defaultStartYear;
  var originalTitle = tracked
    ? tracked.originalTitle
    : stripCountSuffix(e.calendar.title || '');
  var currentYear = new Date().getFullYear();
  var count = computeCount(currentYear, startYear);
  var preview = isTracked && isValidStartYear(startYear, currentYear)
    ? formatTitle(originalTitle, count)
    : '';

  var section = CardService.newCardSection();

  section.addWidget(
    CardService.newDecoratedText()
      .setText('Track yearly count')
      .setWrapText(true)
      .setSwitchControl(
        CardService.newSwitch()
          .setFieldName('isTracked')
          .setValue('true')
          .setSelected(isTracked)
      )
  );

  section.addWidget(
    CardService.newTextInput()
      .setFieldName('startYear')
      .setTitle('Start year')
      .setValue(String(startYear))
  );

  if (preview) {
    section.addWidget(CardService.newTextParagraph().setText('Preview: ' + preview));
  }

  var saveAction = CardService.newAction()
    .setFunctionName('onSaveSettings')
    .setParameters({ calendarId: calendarId, baseEventId: baseEventId, originalTitle: originalTitle });

  section.addWidget(
    CardService.newTextButton()
      .setText('Save')
      .setOnClickAction(saveAction)
  );

  builder.addSection(section);
  return builder.build();
}

function buildStorageFullCard() {
  return CardService.newCardBuilder()
    .setHeader(CardService.newCardHeader().setTitle('Calendar Count'))
    .addSection(
      CardService.newCardSection().addWidget(
        CardService.newTextParagraph().setText(
          'Storage full. Could not save. Remove unused events first.'
        )
      )
    )
    .build();
}
