import React, { useState } from "react";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import "primeicons/primeicons.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Dropdown } from "primereact/dropdown";

import "./Signup.css";

function Signup() {
  const [firstname, setFirstName] = useState("");
  const [lastname, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [role, setRole] = useState("");
  const [rollNo, setRollNo] = useState("");
  const navigate = useNavigate();

  const roles = ["admin", "student", "librarian"];

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:3000/api/v1/users/signup",
        {
          firstname,
          lastname,
          email,
          password,
          passwordConfirm,
          role,
          rollNo,
        }
      );

      if (res?.data?.status === "success") {
        alert(
          "Signup successful, please check your email and verify the email"
        );

        navigate("/admin/dashboard");
      } else {
        alert("something went wrong");
      }
    } catch (err) {
      console.error(err);
      alert("Signup failed ❌");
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
          <p>Sign up to create your account</p>

          <form onSubmit={handleSignup}>
            <FloatLabel>
              <InputText
                id="firstname"
                value={firstname}
                onChange={(e) => setFirstName(e.target.value)}
              />
              <label htmlFor="firstname">Firstname</label>
            </FloatLabel>
            <br />

            <FloatLabel>
              <InputText
                id="lastname"
                value={lastname}
                onChange={(e) => setLastName(e.target.value)}
              />
              <label htmlFor="lastname">Lastname</label>
            </FloatLabel>
            <br />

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

            <FloatLabel>
              <Password
                id="passwordConfirm"
                value={passwordConfirm}
                onChange={(e) => setPasswordConfirm(e.target.value)}
                toggleMask
              />
              <label htmlFor="passwordConfirm">Confirm Password</label>
            </FloatLabel>
            <br />
            <FloatLabel>
              <Dropdown
                inputId="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                options={roles}
                className="w-full"
              />
              <label htmlFor="role">Select a Role</label>
            </FloatLabel>
            {/* <br /> */}
            {role === "student" && (
              <FloatLabel>
                <InputText
                  id="rollNo"
                  value={rollNo}
                  onChange={(e) => setRollNo(e.target.value)}
                />
                <label htmlFor="rollNo">Rollno.</label>
              </FloatLabel>
            )}

            <Button label="Sign up" type="submit" className="w-full" />
          </form>

          <p className="switch-auth">
            Already have an account? <a href="/Login">Login</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
