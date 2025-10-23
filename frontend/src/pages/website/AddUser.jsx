import React, { useState } from "react";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import "primeicons/primeicons.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Dropdown } from "primereact/dropdown";
import "./../website/Adduser.css";

function AddUser() {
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
      await axios.post("http://localhost:3000/api/v1/users/signup", {
        firstname,
        lastname,
        email,
        password,
        passwordConfirm,
        role,
        rollNo,
      });

      // localStorage.setItem("token", res.data.token);

      alert("Signup successful ✅");
      navigate("/admin/dashboard");
    } catch (err) {
      console.error(err);
      alert("Signup failed ❌");
    }
  };
  return (
    <>
      <div className="card-box1">
        <div className="auth-right1">
          <div className="auth-card1">
            <h2>Welcome to Plasma</h2>
            <p>Add User</p>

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
              <br />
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
              <Button label="Submit" type="submit" className="w-full" />
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default AddUser;
