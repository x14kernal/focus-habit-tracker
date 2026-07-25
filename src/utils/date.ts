export function getTodayDate() {
  return formatDate(new Date());
}

export function getPreviousDay(date: string) {
  const d = new Date(date);
  d.setDate(d.getDate() - 1);
  return formatDate(d);
}

// to format date into YYYY-MM-DD format
export function formatDate(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

// to format date into 'Jul 14'
export function formatInMonthDay(date: string): string {
  const d = new Date(date);
  return `${d.toLocaleDateString('en-US', { month: 'short' })} ${d.getDate()}`;
}
