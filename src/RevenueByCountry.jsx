import React from 'react';
import { money } from './format.js';

export default function RevenueByCountry({ orders }) {
  const byCountry = {};
  for (const o of orders) byCountry[o.country] = (byCountry[o.country] || 0) + o.total_cents;
  return (
    <table>
      <thead><tr><th>Country</th><th>Revenue</th></tr></thead>
      <tbody>
        {Object.entries(byCountry).map(([c, v]) => <tr key={c}><td>{c}</td><td>{money(v)}</td></tr>)}
      </tbody>
    </table>
  );
}
