const BASE = import.meta.env.VITE_ORDERS_API || 'http://localhost:3001';

export async function getOrders(date) {
  const res = await fetch(`${BASE}/orders?date=${date}`);
  if (!res.ok) throw new Error(`orders API answered ${res.status}`);
  return (await res.json()).orders;
}
