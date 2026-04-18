"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";

export default function Login() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!phone || !password) {
      alert("Enter all fields");
      return;
    }

    if (phone.length !== 10) {
      alert("Phone number must be exactly 10 digits");
      return;
    }

    //  ADMIN LOGIN
    if (phone === "0000000000" && password === "0000") {
      localStorage.setItem("admin", "true");
      alert("Admin login successful");

      router.push("/admin/dashboard"); // ✅ FIXED ROUTE
      return;
    }


    try {
      // ✅ GET users from db.json
      const res = await axios.get("http://localhost:4000/users");
      const users = res.data;

      // ✅ find matching user
      const foundUser = users.find(
        (u: any) =>
          u.phone === phone && u.password === password
      );

      if (foundUser) {
        // ✅ store session
        localStorage.setItem("user", JSON.stringify(foundUser));
        localStorage.removeItem("guest");

        alert("Login successful");

        router.push("/plans");
        router.refresh();
      } else {
        alert("Invalid credentials or User not found");
      }
    } catch (error) {
      alert("Server error. Make sure json-server is running");
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input
          placeholder="Phone"
          minLength={10}
          maxLength={10}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <button type="submit">Login</button>
      </form>

      <br />
      <p>
        New user? <Link href="/signup">Sign Up</Link>
      </p>
    </div>
  );
}
