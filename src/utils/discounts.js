export function applyMondayDiscount(total, date = new Date()) {
  const day = date.getDay();
  const hour = date.getHours();

  if (day === 1 && hour < 10) {
    return total * 0.9;
  }

  return total;
}
