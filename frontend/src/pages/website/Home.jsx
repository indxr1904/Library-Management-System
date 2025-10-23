import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <div className="container">
      <div className="home-card">
        <main className="hero-section1">
          <h2 className="hero-title">Welcome to Plasma</h2>
          <p className="hero-subtitle">
            Plasma is an open-source desktop app that lets you build and run
            automations directly on your machine. No fluff, just fast, visual
            workflows powered by you.
          </p>
          <div className="hero-buttons">
            <Link to="/signup" className="btn btn-primary btn-lg">
              Get Started
            </Link>
            <Link to="/login" className="btn btn-outline btn-lg">
              Login
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
