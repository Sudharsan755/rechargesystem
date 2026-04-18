"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// ✅ TYPE (VERY IMPORTANT)
type Plan = {
  id: number;
  operator: string;
  price: number;
  data: string;
  validity: string;
};

export default function OperatorPlans() {
  const params = useParams();
  const router = useRouter();
  const operator = params.operator as string;

  // ✅ STATE
  const [plans, setPlans] = useState<Plan[]>([]);
  const [mounted, setMounted] = useState(false);

  // ✅ FETCH FROM db.json
  useEffect(() => {
    fetch("http://localhost:4000/plans")
      .then((res) => res.json())
      .then((data) => setPlans(data))
      .catch(() => alert("Error loading plans"));
  }, []);

  // ✅ HYDRATION FIX
  useEffect(() => {
    setMounted(true);
  }, []);

  // ✅ FILTER
  const filteredPlans = plans.filter(
    (plan) =>
      plan.operator.toLowerCase() === operator.toLowerCase()
  );

  if (!mounted) return null;

  return (
    <div className="container">
      <h2>{operator.toUpperCase()} Plans</h2>

      {/* ❌ NO PLANS */}
      {filteredPlans.length === 0 && (
        <p>No plans available for this operator</p>
      )}

      {/* ✅ PLANS GRID */}
      <div className="plans-grid">
        {filteredPlans.map((plan) => (
          <div key={plan.id} className="plan-card">
            <h3>₹{plan.price}</h3>
            <p>📶 {plan.data}</p>
            <p>📅 {plan.validity}</p>

            <button
              onClick={() => {
                const user = localStorage.getItem("user");
                const guest = localStorage.getItem("guest");

                // ❌ Not logged in
                if (!user || guest === "true") {
                  alert("Please login to continue");
                  router.push("/login");
                  return;
                }

                // ✅ Go to recharge
                router.push(
                  `/recharge?operator=${plan.operator}&amount=${plan.price}`
                );
              }}
            >
              Recharge
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}