import React, { useEffect, useState } from 'react';
import { getOrders } from './api.js';
import { money } from './format.js';
import RevenueByCountry from './RevenueByCountry.jsx';

export default function App() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState(null);
  const today = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    getOrders(today).then(setOrders).catch((e) => setError(e.message));
  }, [today]);

  const total = orders.reduce((s, o) => s + o.total_cents, 0);
  return (
    <main>
      <h1>Sales today</h1>
      {error && <p role="alert">{error}</p>}
      <p>{orders.length} orders, {money(total)}</p>
      <RevenueByCountry orders={orders} />
    </main>
  );
}
