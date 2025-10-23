import React, { useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import "primeicons/primeicons.css";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { Dropdown } from "primereact/dropdown";
import "./../website/Adduser.css";

function EditUser() {
  const { id } = useParams();

  const [firstname, setFirstName] = useState("");
  const [lastname, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const roles = ["admin", "student", "librarian"];

  useEffect(() => {
    axios.get(`http://localhost:3000/api/v1/users/${id}`).then((res) => {
      const user = res.data.data.docs;
      setFirstName(user.firstname),
        setLastName(user.lastname),
        setEmail(user.email);
      setRole(user.role);
    });
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.patch(`http://localhost:3000/api/v1/users/${id}`, {
        firstname,
        lastname,
        email,
        role,
      });

      alert("Updated successful ✅");
      navigate("/admin/usermanagement");
    } catch (err) {
      console.error(err);
      alert("Updation failed ❌");
    }
  };
  return (
    <>
      <div className="card-box1">
        <div className="auth-right1">
          <div className="auth-card1">
            <h2>Welcome to Plasma</h2>
            <p>Update User</p>

            <form onSubmit={handleUpdate}>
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
                <Dropdown
                  inputId="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  options={roles}
                  optionLabel="name"
                  className="w-full"
                />
                <label htmlFor="role">Select a Role</label>
              </FloatLabel>

              <Button label="Update" type="submit" className="w-full" />
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default EditUser;
