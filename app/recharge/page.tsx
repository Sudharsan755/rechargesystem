"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function RechargePage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const defaultOperator = searchParams.get("operator") || "";
  const defaultAmount = searchParams.get("amount") || "";

  const [mobile, setMobile] = useState("");
  const [operator, setOperator] = useState(defaultOperator);
  const [amount, setAmount] = useState(defaultAmount);
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [processing, setProcessing] = useState(false);

  const handleRecharge = async () => {
    if (!mobile || !operator || !amount) {
      alert("Please fill all fields");
      return;
    }

    if (mobile.length !== 10) {
      alert("Mobile number must be 10 digits");
      return;
    }

    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      alert("User not logged in");
      router.push("/login");
      return;
    }

    const user = JSON.parse(storedUser);

    if (!user.phone) {
      alert("User phone missing");
      router.push("/login");
      return;
    }

    setProcessing(true);

    setTimeout(async () => {
      const newRecharge = {
        id: Date.now(),
        mobile: String(mobile).trim(),
        operator: String(operator).trim(),
        amount: Number(amount),
        paymentMethod,
        status: "Success",
        date: new Date().toLocaleString(),
        userPhone: String(user.phone).trim(),
      };

      try {
        const res = await fetch("http://localhost:4000/recharges", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newRecharge),
        });

        if (!res.ok) {
          throw new Error("Failed to save recharge");
        }

        alert("Recharge Successful ✅");
        router.push("/dashboard");
      } catch (error) {
        console.error("Error saving recharge:", error);
        alert("Error saving recharge");
      }

      setProcessing(false);
    }, 1500);
  };

  return (
    <div className="container">
      <h2>Mobile Recharge</h2>

      <input
        type="text"
        placeholder="Enter Mobile Number"
        value={mobile}
        maxLength={10}
        onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
      />

      <input value={operator} readOnly />

      <input value={amount} readOnly />

      <h4>Select Payment Method</h4>

      <select
        value={paymentMethod}
        onChange={(e) => setPaymentMethod(e.target.value)}
      >
        <option value="UPI">UPI</option>
        <option value="Card">Card</option>
        <option value="Net Banking">Net Banking</option>
      </select>

      {paymentMethod === "UPI" && <input placeholder="Enter UPI ID" />}

      {paymentMethod === "Card" && (
        <>
          <input
            placeholder="Card Number"
            maxLength={12}
            onChange={(e) => {
              e.target.value = e.target.value.replace(/\D/g, "");
            }}
          />
          <input placeholder="Expiry (MM/YYYY)" />
          <input
            placeholder="CVV"
            maxLength={3}
            onChange={(e) => {
              e.target.value = e.target.value.replace(/\D/g, "");
            }}
          />
        </>
      )}

      {paymentMethod === "Net Banking" && (
        <>
          <input placeholder="Bank Name" />
          <input placeholder="User ID" />
        </>
      )}

      <br />
      <br />

      <button onClick={handleRecharge} disabled={processing}>
        {processing ? "Processing..." : "Pay Now"}
      </button>
    </div>
  );
}