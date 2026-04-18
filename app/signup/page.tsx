"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function Signup() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const router = useRouter();

  const handleSignup = async(e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !phone || !password) {
      alert("All fields required");
      return;
    }
    if (phone.length !== 10 || phone === "0000000000") {
    alert("Phone number must be exactly 10 digits and not all zeros");
    return;
    }

    // Save to localStorage (db.json database)
    try{
      await axios.post ("http://localhost:4000/users",{
        name,phone,password
      });

    alert("Signup successful");
    router.push("/login");
    }
    catch(err)
    {
      alert("error in data saving");
    }
  };

  return (
    <div className="container">
      <h2>Sign Up</h2>

      <form onSubmit={handleSignup}>
        <input
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />

        <input
          placeholder="Phone"
          minLength={10}
          maxLength={10}
          onChange={(e) => setPhone(e.target.value)}
        />
        <br /><br />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}