export function formatPrice(price) {
  const n = Number(price);
  if (isNaN(n)) return "0 RWF";
  return `${n.toLocaleString("en-US")} RWF`;
}