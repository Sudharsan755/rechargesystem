"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function History() {
  const [user, setUser] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      router.push("/login");
      return;
    }

    const parsedUser = JSON.parse(storedUser);
    setUser(parsedUser);

    const phoneStr = String(parsedUser.phone).trim();

    fetch(`http://localhost:4000/recharges?userPhone=${phoneStr}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setHistory(data.reverse());
        } else {
          setHistory([]);
        }
      })
      .catch((error) => {
        console.error("Error loading history:", error);
        setHistory([]);
        alert("Error loading history");
      });
  }, [router]);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="container">
      <h2>Recharge History</h2>

      <div className="user-info">
        <h3>Name: {user.name}</h3>
        <h3>Phone: {user.phone}</h3>
      </div>

      {history.length === 0 ? (
        <p>No recharge history found</p>
      ) : (
        history.map((item: any) => (
          <div key={item.id} className="history-item">
            <p>📱 {item.mobile}</p>
            <p>📡 {item.operator}</p>
            <p>₹ {item.amount}</p>
            <p>💳 {item.paymentMethod}</p>
            <p>📅 {item.date}</p>
            <p>✅ {item.status}</p>
          </div>
        ))
      )}
    </div>
  );
}