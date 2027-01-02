const nairaFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
});

export function formatNaira(amount) {
  return nairaFormatter.format(Number(amount));
}
