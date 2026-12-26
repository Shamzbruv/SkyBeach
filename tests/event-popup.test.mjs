import assert from "node:assert/strict";
import test from "node:test";
import { EVENT_POPUP_ENDS_AT_MS, isEventPopupActive } from "../lib/event-popup.ts";

test("event popup runs until midnight on 1 January in Jamaica", () => {
  assert.equal(new Date(EVENT_POPUP_ENDS_AT_MS).toISOString(), "2027-01-01T05:00:00.000Z");
  assert.equal(isEventPopupActive(EVENT_POPUP_ENDS_AT_MS - 1), true);
  assert.equal(isEventPopupActive(EVENT_POPUP_ENDS_AT_MS), false);
});
