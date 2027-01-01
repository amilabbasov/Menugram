const months = [
  'yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun',
  'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr',
];

/** Local calendar day as YYYY-MM-DD. */
export function dayKey(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function daysAgo(count: number) {
  const date = new Date();
  date.setDate(date.getDate() - count);
  return dayKey(date);
}

export function dayLabel(key: string) {
  if (key === dayKey()) return 'Bu gün';
  if (key === daysAgo(1)) return 'Dünən';
  const [year, month, day] = key.split('-').map(Number);
  const label = `${day} ${months[month - 1]}`;
  return year === new Date().getFullYear() ? label : `${label} ${year}`;
}
