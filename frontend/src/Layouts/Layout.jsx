import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/common/Header";
import Footer from "../components/common/Footer";
import "../styles/layout.css";

export default function Layout() {
  return (
    <div className="container1">
      <Header />
      <main className="hero-section1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
