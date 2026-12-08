/** Дата у форматі «27 листопада 2026 р.» */
export function formatDate(value: string | Date, locale = 'uk-UA'): string {
  const date = typeof value === 'string' ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat(locale, { dateStyle: 'long' }).format(date);
}

/** Ціна у валюті, за замовчуванням гривні */
export function formatPrice(value: number, currency = 'UAH', locale = 'uk-UA'): string {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(value);
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');
}
