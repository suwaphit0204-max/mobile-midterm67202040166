export const PRODUCTS = [
  { id: "chan", name: "ขนมชั้นใบเตย", price: 45 },
  { id: "thong", name: "ทองหยอด", price: 80 },
  { id: "luk", name: "ลูกชุบ", price: 60 },
  { id: "tako", name: "ตะโก้เผือก", price: 35 },
];
export const isInvalid = (v) => v !== "" && (!Number.isInteger(Number(v)) || Number(v) <= 0);

export function calculate(qty, method) {
  const items = PRODUCTS.map((p) => {
    const n = qty[p.id] && !isInvalid(qty[p.id]) ? Number(qty[p.id]) : 0;
    return { ...p, qty: n, total: n * p.price };
  }).filter((i) => i.qty > 0);
  const subtotal = items.reduce((s, i) => s + i.total, 0);
  let discount = 0;
  if (subtotal >= 500) discount = subtotal * 0.1;
  const shipping = method === "delivery" && subtotal > 0 ? 40 : 0;
  const total = subtotal - discount + shipping;
  const deposit = Math.ceil(total * 0.5);
  return { items, subtotal, discount, shipping, total, deposit, balance: total - deposit };
}
export const baht = (n) => `${n.toLocaleString("th-TH", { maximumFractionDigits: 2 })} บาท`;
