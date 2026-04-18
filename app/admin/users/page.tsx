"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function Users() {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:4000/users");
      setUsers(res.data);
    } catch (error) {
      alert("Error fetching users");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Users</h2>

      {users.length === 0 ? (
        <p>No Users Found</p>
      ) : (
        users.map((u) => (
          <div key={u.id}>
            <p><strong>Name:</strong> {u.name}</p>
            <p><strong>Mobile:</strong> {u.phone}</p>
            <hr />
          </div>
        ))
      )}
    </div>
  );
}

