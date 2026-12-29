export function calculateShipping(totalItems, totalPrice) {
  // Ingen frakt syns om inga varor i kundvagnen
  if (totalItems === 0) return 0;

  // Fri frakt vid order över 15 produkter
  if (totalItems > 15) return 0;

  // Annars 25 kr + 10% av totalbeloppet
  return 25 + totalPrice * 0.1;
}
