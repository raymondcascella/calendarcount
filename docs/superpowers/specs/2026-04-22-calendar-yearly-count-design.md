# Google Calendar Yearly Count Add-on — Design Spec

**Date:** 2026-04-22

## Overview

A Google Workspace Add-on (built in Google Apps Script) that appends a zero-indexed yearly count to the title of opted-in recurring Google Calendar events. The count updates automatically via a daily background trigger — no manual action required after initial setup.

**Title format:** `EVENT_TITLE (##)`

Example: An event that started in 2010, viewed in 2026, shows as `Dad's Birthday (16)`.

---

## Architecture

Two runtime contexts:

### 1. Event Sidebar
Renders when the user opens any calendar event. If the event is recurring, it shows opt-in controls. Reads and writes opt-in state to `UserProperties` via Apps Script's `PropertiesService`.

### 2. Daily Time-Driven Trigger
An Apps Script trigger that fires once per day. Iterates all opted-in events, computes the current year's count, and updates that instance's title via the Google Calendar API. The trigger is installed automatically when the first event is opted in, and removed when all events are opted out.

---

## Storage

Uses `PropertiesService.getUserProperties()` — private per Google account, free, no Google Cloud billing required, 500KB limit (sufficient for thousands of events).

**Key:** `eventId` (recurring event base ID)  
**Value:** JSON string `{ "originalTitle": string, "startYear": number }`

`originalTitle` is stored as the source of truth so the `(##)` suffix can be safely stripped and rewritten each run without drift.

On storage write failure, a warning is displayed in the sidebar: "Storage full, could not save."

---

## Sidebar UI

Shown when a recurring event is opened:

| Element | Behavior |
|---|---|
| Checkbox "Track yearly count" | Opts event in/out of tracking |
| Start year text box | Numeric input; only visible when checkbox is checked; defaults to earliest occurrence year of the event |
| Preview label | Shows live preview, e.g., `Dad's Birthday (6)` |
| Save button | Writes state to `UserProperties` |

When unchecked and saved: removes the entry from `UserProperties`, leaves the event title unchanged.

Non-recurring events: checkbox is disabled with message "This event does not repeat."

---

## Daily Trigger Logic

For each opted-in event:

1. Fetch the current year's instance via Calendar API
2. Compute count: `currentYear - startYear` (zero-indexed; start year = 0)
3. Skip update if title already matches `ORIGINAL_TITLE (##)`
4. Update instance title to `ORIGINAL_TITLE (##)`
5. On Calendar API failure: log error, continue to next event

---

## Edge Cases

| Scenario | Behavior |
|---|---|
| Event deleted from calendar | Silently remove from `UserProperties` |
| Start year equals current year | Count is `(0)` — valid |
| Start year is in the future | Sidebar shows validation error, blocks save |
| Title already has `(##)` from prior run | Strip old suffix using `originalTitle`, write new one |
| Non-recurring event | Sidebar shows disabled checkbox with explanatory message |

---

## Cost & Quotas

Entirely free. Runs within Apps Script free-tier limits:

| Resource | Free quota |
|---|---|
| Script runtime | 6 min/execution |
| Daily triggers | 20 max |
| PropertiesService storage | 500KB |
| Calendar API calls | 10,000/day |

A personal calendar with dozens of tracked events uses a negligible fraction of these limits.

---

## Out of Scope

- Backfilling past event instances
- Stripping `(##)` on opt-out (title left as-is)
- Multi-user / shared calendar support
- Custom count formats beyond `TITLE (##)`
