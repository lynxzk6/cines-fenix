import test from "node:test";
import assert from "node:assert/strict";
import { localDateKey, getCinemaDates } from "../src/lib/dates.ts";
import { getDemoScreenings } from "../src/data/screenings.ts";

test("la fecha sigue el día argentino cuando UTC ya cambió de día", () => {
  assert.equal(localDateKey(new Date("2026-10-16T02:59:59Z")), "2026-10-15");
  assert.equal(localDateKey(new Date("2026-10-16T03:00:00Z")), "2026-10-16");
});

test("el selector cruza de mes y de año sin repetir ni saltear fechas", () => {
  const dates = getCinemaDates("2026-12-29");
  assert.deepEqual(dates.map((date) => date.value), ["2026-12-29", "2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02", "2027-01-03", "2027-01-04"]);
  assert.equal(dates[3].weekday, "vie");
  assert.equal(getCinemaDates("2028-02-28", 3)[1].value, "2028-02-29");
});

test("las funciones son inequívocamente demo, identificables y no inventan precios ni stock", () => {
  const sessions = getDemoScreenings("2026-10-15");
  assert.equal(new Set(sessions.map((session) => session.id)).size, sessions.length);
  assert.ok(sessions.every((session) => session.isDemo === true && !('price' in session) && !('availability' in session)));
  assert.ok(sessions.every((session) => /^\d{2}:\d{2}$/.test(session.time)));
});

test("hay estados vacíos por fecha y película sin funciones para próximos estrenos", () => {
  const sessions = getDemoScreenings("2026-10-15");
  assert.equal(sessions.filter((session) => session.date === "2026-10-21").length, 0);
  assert.equal(sessions.filter((session) => session.date === "2026-10-19" && session.movieId === "flow").length, 0);
  assert.equal(sessions.filter((session) => session.movieId === "wicked").length, 0);
  assert.ok(sessions.some((session) => session.movieId === "flow" && session.date === "2026-10-15"));
});
