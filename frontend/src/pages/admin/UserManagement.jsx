import { useEffect, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "primereact/button";
import { Navigate } from "react-router-dom";
// import { ProductService } from "./service/ProductService";
import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import "./../../styles/Usermanagement.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const [role, setRole] = useState("");

  const [products, setProducts] = useState([]);

  const handleAdd = () => {
    navigate("/admin/adduser");
  };

  const handleBack = () => {
    navigate("/admin/dashboard");
  };

  const handleEdit = (id) => {
    navigate(`/admin/edituser/${id}`);
  };

  const handleDelete = (id) => {
    console.log(id);
    fetch(`http://localhost:3000/api/v1/users/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => {
        setProducts((prevProducts) =>
          prevProducts.filter((user) => user._id !== id)
        );
        alert("User deleted successfully");
      });
  };

  const actionbutton = (rowData) => {
    return (
      <div className="flex gap-2">
        <Button
          icon="pi pi-pen-to-square"
          className="p-button-rounded p-button-success p-button-sm"
          onClick={() => handleEdit(rowData?._id)}
        />
        <Button
          icon="pi pi-times-circle"
          className="p-button-rounded p-button-danger p-button-sm"
          onClick={() => handleDelete(rowData?._id)}
        />
      </div>
    );
  };

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("userData"));
    if (userData) {
      setRole(userData.role);
    }

    fetch("http://localhost:3000/api/v1/users")
      .then((res) => res.json())
      .then((result) => {
        setProducts(result.data.docs || []);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      <div className="card flex justify-content-center mb-4">
        <p className="text-lg font-semibold">Logged in as: {role}</p>
      </div>

      <div className="card-box">
        <div className="btn-add">
          <Button label="←" className="addbtn" onClick={handleBack} />
          <Button label="Add User" className="addUser" onClick={handleAdd} />
        </div>
        <div className="card">
          <DataTable value={products} tableStyle={{ minWidth: "50rem" }}>
            <Column field="firstname" header="First Name" />
            <Column field="lastname" header="Last Name" />
            <Column field="email" header="Email" />
            <Column field="role" header="Role" />
            <Column field="rollNo" header="Rollno" />
            <Column
              field="verified"
              header="Verified"
              body={(rowData) => (rowData.verified ? "Yes" : "No")}
            />
            <Column
              body={(rowData) => actionbutton(rowData)}
              header="Action"
              style={{ minWidth: "8rem" }}
            />
          </DataTable>
        </div>
      </div>
    </>
  );
}
