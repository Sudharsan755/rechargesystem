"use client";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const handleGuest = () => {
    localStorage.removeItem("user"); // ensure no user
    localStorage.setItem("guest", "true"); // mark guest
    router.push("/plans"); // or your operator page
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Recharge System</h1>

      <button onClick={() => router.push("/login")}>
        Login
      </button>

      <button onClick={handleGuest}>
        Guest
      </button>
    </div>
  );
}