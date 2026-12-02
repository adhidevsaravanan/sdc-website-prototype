/** One clock snapshot per page load keeps every date badge and filter in sync. */
export const TODAY_START = (() => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date.getTime();
})();

export function getEventTimestamp(dateString: string) {
  const timestamp = Date.parse(dateString);
  return Number.isFinite(timestamp) ? timestamp : 0;
}
