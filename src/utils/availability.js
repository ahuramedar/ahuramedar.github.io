// Badge styles for each value a product's `availability` field can take.
const STYLES = {
  'موجود': { dot: 'bg-emerald-600', text: 'text-emerald-700 dark:text-emerald-400' },
  'بزودی': { dot: 'bg-amber-500 dark:bg-amber-400', text: 'text-amber-700 dark:text-amber-400' },
  'ناموجود': { dot: 'bg-red-400', text: 'text-red-500 dark:text-red-400' },
}

/** Unknown values fall back to the "unavailable" style. */
export function getAvailabilityStyle(availability) {
  return STYLES[availability] || STYLES['ناموجود']
}
