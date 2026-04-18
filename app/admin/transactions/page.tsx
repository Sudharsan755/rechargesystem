"use client";

import { useState, useEffect } from "react";

export default function Transactions() {
  const [data, setData] = useState<any[]>([]);
  const [filter, setFilter] = useState("All");

  // ✅ FETCH FROM API (FIXED)
  useEffect(() => {
    fetch("http://localhost:4000/recharges")
      .then((res) => res.json())
      .then((result) => {
        if (Array.isArray(result)) {
          setData(result);
        } else {
          setData([]);
        }
      })
      .catch(() => {
        setData([]);
        alert("Error loading transactions");
      });
  }, []);

  // ✅ SAFE FILTER (important fix)
  const filteredData =
    filter === "All"
      ? data
      : data.filter(
          (r) =>
            r.operator &&
            r.operator.toLowerCase() === filter.toLowerCase()
        );

  return (
    <div className="container">
      <h2>All Transactions</h2>

      {/* 🔽 FILTER */}
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option>All</option>
        <option>Airtel</option>
        <option>Jio</option>
        <option>Vi</option>
        <option>BSNL</option>
      </select>

      <br /><br />

      {/* ❌ No Data */}
      {filteredData.length === 0 && (
        <p>No transactions found</p>
      )}

      {/* ✅ LIST */}
      {filteredData.map((r) => (
        <div key={r.id} className="history-item">
          <p>📱 {r.mobile}</p>
          <p>📡 {r.operator}</p>
          <p>₹ {r.amount}</p>
          <p>💳 {r.paymentMethod}</p>
          <p>📅 {r.date}</p>
          <p>✅ {r.status}</p>
        </div>
      ))}
    </div>
  );
}