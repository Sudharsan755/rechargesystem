"use client";

import { useState, useEffect } from "react";
import axios from "axios";

export default function Plans() {
  const [plans, setPlans] = useState<any[]>([]);

  const [operator, setOperator] = useState("");
  const [price, setPrice] = useState("");
  const [data, setData] = useState("");
  const [validity, setValidity] = useState("");

  const [editId, setEditId] = useState<number | null>(null);

  // ✅ FETCH PLANS
  const fetchPlans = async () => {
    const res = await axios.get("http://localhost:4000/plans");
    setPlans(res.data);
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  // ✅ ADD / UPDATE
  const handleSave = async () => {
    if (!operator || !price || !data || !validity) {
      alert("Fill all fields");
      return;
    }

    if (editId) {
      // ✏️ UPDATE
      await axios.put(`http://localhost:4000/plans/${editId}`, {
        operator,
        price: Number(price),
        data,
        validity,
      });
      alert("Plan updated");
    } else {
      // ➕ ADD
      await axios.post("http://localhost:4000/plans", {
        operator,
        price: Number(price),
        data,
        validity,
      });
      alert("Plan added");
    }

    // reset
    setOperator("");
    setPrice("");
    setData("");
    setValidity("");
    setEditId(null);

    fetchPlans(); // refresh list
  };

  // ✏️ EDIT
  const handleEdit = (plan: any) => {
    setEditId(plan.id);
    setOperator(plan.operator);
    setPrice(plan.price.toString());
    setData(plan.data);
    setValidity(plan.validity);
  };

  // ❌ DELETE
  const handleDelete = async (id: number) => {
    await axios.delete(`http://localhost:4000/plans/${id}`);
    fetchPlans();
  };

  return (
    <div className="container">
      <h2>Manage Plans</h2>

      <input
        placeholder="Operator"
        value={operator}
        onChange={(e) => setOperator(e.target.value)}
      />

      <input
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <input
        placeholder="Data"
        value={data}
        onChange={(e) => setData(e.target.value)}
      />

      <input
        placeholder="Validity"
        value={validity}
        onChange={(e) => setValidity(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSave}>
        {editId ? "Update Plan" : "Add Plan"}
      </button>

      <hr />

      {/* ✅ PLAN LIST */}
      {plans.map((p) => (
        <div key={p.id}>
          <p>
            {p.operator} - ₹{p.price} | {p.data} | {p.validity}
          </p>

          <button onClick={() => handleEdit(p)}>Edit</button>
          <button onClick={() => handleDelete(p.id)}>Delete</button>

          <hr />
        </div>
      ))}
    </div>
  );
}