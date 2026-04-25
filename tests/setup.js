global.Logger = { log: jest.fn() };
global.PropertiesService = { getUserProperties: jest.fn() };
global.CalendarApp = {};
global.Calendar = { Events: {} };
global.CardService = {};
global.ScriptApp = { getProjectTriggers: jest.fn(), newTrigger: jest.fn(), deleteTrigger: jest.fn() };
global.Session = { getActiveUser: jest.fn() };
