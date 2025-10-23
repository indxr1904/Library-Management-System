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

  const [products, setProducts] = useState([]);

  const handleAdd = () => {
    navigate("/admin/addbook");
  };

  const handleBack = () => {
    navigate("/admin/dashboard");
  };

  const handleEdit = (id) => {
    navigate(`/admin/editbook/${id}`);
  };

  const handleDelete = (id) => {
    console.log(id);
    fetch(`http://localhost:3000/api/v1/books/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => {
        setProducts((prevProducts) =>
          prevProducts.filter((user) => user._id !== id)
        );
        alert("Book deleted successfully");
      });
  };

  const handleCopy = (id) => {
    navigate(`/admin/bookcopies/${id}`);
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
        <Button
          icon="pi pi-eye"
          className="p-button-rounded p-button-danger p-button-sm"
          onClick={() => handleCopy(rowData?._id)}
        />
      </div>
    );
  };

  useEffect(() => {
    fetch("http://localhost:3000/api/v1/books")
      .then((res) => res.json())
      .then((result) => {
        setProducts(result.data.books || []);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      <div className="card flex justify-content-center mb-4">
        <p className="text-lg font-semibold"></p>
      </div>

      <div className="card-box">
        <div className="btn-add">
          <Button label="←" className="addbtn" onClick={handleBack} />
          <Button label="Add Book" className="addUser" onClick={handleAdd} />
        </div>
        <div className="card">
          <DataTable value={products} tableStyle={{ minWidth: "50rem" }}>
            <Column field="title" header="Title" />
            <Column field="author" header="Author" />
            <Column field="isbn" header="Isbn" />
            <Column field="category" header="Category" />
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
