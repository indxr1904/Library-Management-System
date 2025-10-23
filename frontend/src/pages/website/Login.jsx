import React, { useState } from "react";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import "primeicons/primeicons.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Signup.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/api/v1/users/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userData", JSON.stringify(res.data.data));

      const role = res.data.data.role;

      if (role === "student") navigate("/student");
      else if (role === "admin" || role === "librarian")
        navigate("/admin/dashboard");
    } catch (err) {
      console.error(err);
      alert("Login failed ❌");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-left">
        <img src="/img5.jpg" alt="background" className="background-img" />
        <div className="brand">
          <i className="pi-star-half"></i> Plasma
        </div>
        <blockquote>
          “Finally, A product that is all about us!, full automation at our
          fingertips!!!”
        </blockquote>
        <div className="author">
          <img
            src="https://primefaces.org/cdn/primereact/images/avatar/onyamalimba.png"
            alt="User"
          />
          <span>OneBadDev @elldecodes</span>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <h2>Welcome to Plasma</h2>
          <p>Please Login</p>

          <form onSubmit={handleSignup}>
            <FloatLabel>
              <InputText
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <label htmlFor="email">Email</label>
            </FloatLabel>
            <br />

            <FloatLabel>
              <Password
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                toggleMask
              />
              <label htmlFor="password">Password</label>
            </FloatLabel>

            <br />

            <Button label="Login" type="submit" className="w-full" />
          </form>

          <p className="switch-auth">
            Don't have an account? <a href="/Signup">Sign up</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
