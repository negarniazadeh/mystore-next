export function formatPrice(value: string): string {
  const numbersOnly = value.replace(/\D/g, "");

  return numbersOnly.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
