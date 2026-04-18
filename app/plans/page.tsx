"use client";
import { useRouter } from "next/navigation";

export default function Plans() {
  const router = useRouter();

  const operators = ["Airtel", "Jio", "Vi", "BSNL"];

  return (
    <div className="container">
      {/* ✅ Dashboard Icon/Button */}
      <div style={{ position: "absolute", top: 20, right: 20 }}>
        <button onClick={() => router.push("/dashboard")}>
          👤 Dashboard
        </button>
      </div>
      <h2>Select Operator</h2>

      <div className="grid-container">
      {operators.map((op) => (
      <div key={op} className="card">
        <img src={`/${op.toLowerCase()}.png`} alt={op} />
      
        <button onClick={() => router.push(`/plans/${op}`)}>
          {op}
        </button>
      </div>
    ))}
</div>
    </div>
  );
}