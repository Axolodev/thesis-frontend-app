/**
 * Returns a human-readable string describing how long ago a date occurred.
 * Automatically selects the most appropriate unit (days > hours > minutes).
 *
 * @param date - The date to compare against the current time
 * @param locale - The locale for formatting (e.g., "en", "de", "es")
 * @returns A formatted string like "5 hours ago" or "vor 3 Tagen"
 */
export function getRelativeTimestamp(
  date: Date,
  locale: string = 'en',
): string {
  const now = new Date();
  const parsedTimestamp = new Date(date);
  const diffMs = now.getTime() - parsedTimestamp.getTime();

  const minutes = Math.floor(diffMs / (1000 * 60));
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  const formatter = new Intl.RelativeTimeFormat(locale, {
    localeMatcher: 'best fit',
    numeric: 'always',
    style: 'long',
  });

  if (days > 0) {
    return formatter.format(-days, 'day');
  } else if (hours > 0) {
    return formatter.format(-hours, 'hour');
  } else {
    return formatter.format(-minutes, 'minute');
  }
}
