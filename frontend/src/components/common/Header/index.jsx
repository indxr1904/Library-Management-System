import React from "react";
import { Menubar } from "primereact/menubar";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { useNavigate } from "react-router-dom";
import { Avatar } from "primereact/avatar";
import "./header.css";

export default function Header() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const items = [
    { label: "Home", icon: "pi pi-home", command: () => navigate("/") },
    { label: "Features", icon: "pi pi-star" },
    { label: "Contact", icon: "pi pi-envelope" },
  ];

  const start = <i className="pi pi-star-half-fill  logo-icon "></i>;

  const end = token ? (
    <div className="flex align-items-center gap-2">
      <div className="btn-class">
        <InputText placeholder="Search" type="text" className="btn-search" />
        <Avatar
          icon="pi pi-user"
          shape="circle"
          className="avatar"
          onClick={() => navigate("/profile")}
        />
        <Button
          className="btn-logout"
          rounded
          icon="pi pi-sign-out"
          severity="danger"
          onClick={handleLogout}
        />
      </div>
    </div>
  ) : (
    <div className="flex align-items-center gap-2">
      <InputText
        placeholder="Search"
        type="text"
        className="w-8rem sm:w-auto"
      />
      <Button
        label="Login"
        className="btn-login"
        onClick={() => navigate("/login")}
      />
      <Button
        label="Signup"
        className="btn-signup"
        onClick={() => navigate("/signup")}
      />
    </div>
  );

  return <Menubar model={items} start={start} end={end} />;
}
