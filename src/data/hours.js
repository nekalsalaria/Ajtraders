// Single source of truth for shop timings (24-hour clock, India time).
// 0 = Sunday ... 6 = Saturday. Change timings ONLY here.
export const OPEN_HOURS = {
  0: [10, 16],
  1: [9, 19],
  2: [9, 19],
  3: [9, 19],
  4: [9, 19],
  5: [9, 19],
  6: [9, 19],
};

export const DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

export function istNow() {
  return new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
}

export function isOpenNow() {
  const now = istNow();
  const [from, to] = OPEN_HOURS[now.getDay()];
  const h = now.getHours() + now.getMinutes() / 60;
  return h >= from && h < to;
}

export function fmtHour(h) {
  const ap = h >= 12 ? "PM" : "AM";
  return `${h % 12 || 12}:00 ${ap}`;
}