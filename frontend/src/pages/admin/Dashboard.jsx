import { useEffect, useState } from "react";
import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import "./../../styles/Dashboard.css";

export default function Dashboard() {
  const [role, setRole] = useState("");

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("userData"));
    if (userData) {
      setRole(userData.role);
    }
  }, []);

  return (
    <>
      <div className="card flex justify-content-center mb-4">
        <p className="text-lg font-semibold">Logged in as: {role}</p>
      </div>

      <div className="card">Welcome to Dashboard</div>
    </>
  );
}
