import "primeicons/primeicons.css";
import { Badge } from "primereact/badge";
import { Menu } from "primereact/menu";
import "primeflex/primeflex.css";
import { Navigate, Outlet, useNavigate, useLocation } from "react-router-dom";
import "../styles/welcome.css";
import menuConfig from "./../config/menuConfig.json";
import { useState, useEffect } from "react";

function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const userData = JSON.parse(localStorage.getItem("userData"));
  const userName = userData?.name || "User";
  const userRole = userData?.role || "student";

  const [activeItem, setActiveItem] = useState("");

  useEffect(() => {
    const roleItems = menuConfig[userRole] || [];
    const active = roleItems.find((item) => item.route === location.pathname);
    if (active) setActiveItem(active.label);
  }, [location.pathname, userRole]);

  const handleMenuClick = (item) => {
    if (item.route) {
      setActiveItem(item.label);
      navigate(item.route);
    }
  };

  const itemRenderer = (item) => (
    <div
      className={`p-menuitem-content ${
        activeItem === item.label ? "active-menu" : ""
      }`}
      onClick={() => handleMenuClick(item)}
    >
      <a className="flex align-items-center p-menuitem-link">
        <span className={item.icon} />
        <span className="mx-2">{item.label}</span>
        {item.badge && <Badge className="ml-auto" value={item.badge} />}
      </a>
    </div>
  );

  const roleMenu = (menuConfig[userRole] || []).map((item) => ({
    ...item,
    template: itemRenderer,
  }));

  const baseItems = [
    {
      template: () => (
        <span className="inline-flex align-items-center gap-1 px-2 py-2">
          <i className="pi pi-star-half-fill text-yellow-500"></i>
          <span className="font-medium text-xl font-semibold">
            PLASMA<span className="text-primary"></span>
          </span>
        </span>
      ),
    },
    { separator: true },
    {
      label: `Welcome, ${userName}`,
      items: roleMenu,
    },
    { separator: true },
    {
      label: "Logout",
      icon: "pi pi-sign-out",
      command: handleLogout,
      template: itemRenderer,
    },
  ];

  const token = localStorage.getItem("token");

  return token ? (
    <div className="flex" style={{ width: "100%", height: "100%" }}>
      <div
        style={{
          width: "300px",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          borderRight: "1px solid #ccc",
        }}
      >
        <div>
          <Menu model={baseItems.slice(0, -1)} className="sidebar" />
        </div>

        <div>
          <Menu model={baseItems.slice(-1)} className="sidebar" />
        </div>
      </div>

      <div style={{ flex: 1, height: "100%" }}>
        <Outlet />
      </div>
    </div>
  ) : (
    <Navigate to="/login" replace />
  );
}

export default AdminLayout;
