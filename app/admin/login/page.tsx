"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginAdmin } from "@/store/adminSlice";
import { useAppDispatch } from "@/store/hooks";

export default function AdminLogin() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const [id, setId] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (id === "0000000000" && password === "0000") {
      dispatch(loginAdmin({ id, password }));
      router.push("/admin/dashboard");
    } else {
      alert("Invalid Admin Credentials");
    }
  };

  return (
    <div>
      <h2>Admin Login</h2>

      <input
        placeholder="Admin ID"
        onChange={(e) => setId(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
