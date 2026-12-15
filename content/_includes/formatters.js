// Intl formatters are expensive to construct, so each one is made once and reused (toLocaleString makes a new one per call).
export const numberFormat = new Intl.NumberFormat("en-US");
export const dateTimeFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" });
export const mediumDateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });
export const longDateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });
export const monthYearFormat = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

const monthFormats = new Map();

export function formatMonth(date, month) {
	if(!monthFormats.has(month)) {
		monthFormats.set(month, new Intl.DateTimeFormat("en-US", { month, timeZone: "UTC" }));
	}
	return monthFormats.get(month).format(date);
}
