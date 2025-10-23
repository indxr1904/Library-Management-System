import { useEffect, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "primereact/button";
import { Navigate } from "react-router-dom";
import { useParams } from "react-router-dom";
// import { ProductService } from "./service/ProductService";
import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import "./../../styles/Usermanagement.css";

export default function Dashboard() {
  const { id } = useParams();
  const [copies, setCopies] = useState([]);
  const navigate = useNavigate();

  // const [setProducts] = useState([]);

  const handleAdd = (id) => {
    navigate(`/admin/addcopies/${id}`);
  };

  const handleBack = () => {
    navigate("/admin/bookmanagement");
  };

  const handleEdit = (id) => {
    navigate(`/admin/editcopy/${id}`);
  };

  const handleDelete = (id) => {
    console.log(id);
    fetch(`http://localhost:3000/api/v1/copies/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => {
        setCopies((prevProducts) =>
          prevProducts.filter((user) => user._id !== id)
        );
        alert("Copy deleted successfully");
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
    fetch(`http://localhost:3000/api/v1/copies/book/${id} `)
      .then((res) => res.json())
      .then((result) => {
        setCopies(result.data.copies || []);
      })
      .catch((err) => console.log(err));
  }, [id]);

  return (
    <>
      <div className="card flex justify-content-center mb-4">
        <p className="text-lg font-semibold"></p>
      </div>

      <div className="card-box">
        <div className="btn-add">
          <Button label="←" className="addbtn" onClick={handleBack} />

          <Button
            label="Add Copy"
            className="addUser"
            onClick={() => handleAdd(id)}
          />
        </div>
        <div className="card">
          <DataTable value={copies} tableStyle={{ minWidth: "50rem" }}>
            <Column field="bookId.title" header="Book Title" />
            <Column field="copycode" header="Copycode" />
            <Column field="status" header="Status" />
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
