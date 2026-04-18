"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/login");
  };

  useEffect(() => {
  const storedUser = localStorage.getItem("user");

  if (!storedUser) {
    alert("Login required");
    router.push("/login");
    return;
  }

  const parsedUser = JSON.parse(storedUser);

  console.log("Logged user phone:", parsedUser.phone); // ✅ DEBUG

  setUser(parsedUser);

 fetch("http://localhost:4000/recharges")
  .then((res) => res.json())
  .then((data) => {
    console.log("All Data:", data);

    const filtered = data.filter(
      (item: any) =>
        String(item.userPhone).trim() === String(parsedUser.phone).trim()
    );

    console.log("Filtered Data:", filtered);

    setHistory(filtered.reverse());
  })
  .catch((err) => {
    console.error(err);
    setHistory([]);
  });

}, [router]);


  if (!user) return <p>Loading...</p>;

  return (
    <div className="container">
      <div className="dashboard-header">
        <h2>Dashboard</h2>
        <button onClick={handleLogout}>Logout</button>
      </div>

      <div className="user-info">
        <h3>Name: {user.name}</h3>
        <h3>Phone: {user.phone}</h3>
      </div>

      <h3>Recharge History</h3>

      {history.length === 0 ? (
        <p>No recharge history</p>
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
