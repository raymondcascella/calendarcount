const { getTrackedEvent, saveTrackedEvent, removeTrackedEvent, getAllTrackedEvents } = require('../src/storage');

describe('storage', () => {
  let mockProps;

  beforeEach(() => {
    mockProps = {
      getProperty: jest.fn(),
      setProperty: jest.fn(),
      deleteProperty: jest.fn(),
      getProperties: jest.fn(),
    };
    global.PropertiesService.getUserProperties.mockReturnValue(mockProps);
  });

  describe('getTrackedEvent', () => {
    test('returns parsed object when event exists', () => {
      mockProps.getProperty.mockReturnValue(
        JSON.stringify({ originalTitle: "Dad's Birthday", startYear: 2020 })
      );
      expect(getTrackedEvent('abc123')).toEqual({ originalTitle: "Dad's Birthday", startYear: 2020 });
      expect(mockProps.getProperty).toHaveBeenCalledWith('abc123');
    });

    test('returns null when event not tracked', () => {
      mockProps.getProperty.mockReturnValue(null);
      expect(getTrackedEvent('missing')).toBeNull();
    });
  });

  describe('saveTrackedEvent', () => {
    test('writes JSON to UserProperties and returns true', () => {
      const result = saveTrackedEvent('abc123', "Dad's Birthday", 2020);
      expect(mockProps.setProperty).toHaveBeenCalledWith(
        'abc123',
        JSON.stringify({ originalTitle: "Dad's Birthday", startYear: 2020 })
      );
      expect(result).toBe(true);
    });

    test('returns false when storage throws', () => {
      mockProps.setProperty.mockImplementation(() => { throw new Error('Quota exceeded'); });
      expect(saveTrackedEvent('abc123', "Dad's Birthday", 2020)).toBe(false);
    });
  });

  describe('removeTrackedEvent', () => {
    test('deletes the property key', () => {
      removeTrackedEvent('abc123');
      expect(mockProps.deleteProperty).toHaveBeenCalledWith('abc123');
    });
  });

  describe('getAllTrackedEvents', () => {
    test('returns array of tracked events', () => {
      mockProps.getProperties.mockReturnValue({
        'abc123': JSON.stringify({ originalTitle: "Dad's Birthday", startYear: 2020 }),
        'def456': JSON.stringify({ originalTitle: 'Anniversary', startYear: 2015 }),
      });
      const result = getAllTrackedEvents();
      expect(result).toHaveLength(2);
      expect(result).toContainEqual({ eventId: 'abc123', originalTitle: "Dad's Birthday", startYear: 2020 });
      expect(result).toContainEqual({ eventId: 'def456', originalTitle: 'Anniversary', startYear: 2015 });
    });

    test('returns empty array when nothing tracked', () => {
      mockProps.getProperties.mockReturnValue({});
      expect(getAllTrackedEvents()).toEqual([]);
    });
  });
});
