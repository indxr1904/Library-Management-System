import { useEffect, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { useNavigate } from "react-router-dom";
import { Button } from "primereact/button";
import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Calendar } from "primereact/calendar";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import "./../../styles/Usermanagement.css";

export default function BookAssignment() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState([]);
  const [rollNo, setRollNo] = useState("");
  const [dueDate, setDueDate] = useState(null);
  const [status, setStatus] = useState("");

  const statusOptions = [
    { label: "None", value: "" },
    { label: "Issued", value: "issued" },
    { label: "Returned", value: "returned" },
    { label: "Overdue", value: "overdue" },
  ];

  const handleAdd = () => navigate("/admin/addbookassignment");
  const handleBack = () => navigate("/admin/dashboard");
  const handleEdit = (id) => navigate(`/admin/editassign/${id}`);

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/api/v1/assignment/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const result = await res.json();

      if (result.status === "success") {
        setProducts((prev) => prev.filter((item) => item._id !== id));
        setFilter((prev) => prev.filter((item) => item._id !== id));
        alert("Book deleted successfully");
      } else {
        alert(result.message || "Failed to delete");
      }
    } catch (err) {
      console.error(err);
      alert("Error deleting book");
    }
  };

  const actionbutton = (rowData) => (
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

  useEffect(() => {
    const fetchAssignments = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await fetch("http://localhost:3000/api/v1/assignment", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const result = await res.json();
        const allData = result?.data?.collection || [];
        setProducts(allData);
        setFilter(allData);
      } catch (err) {
        console.error(err);
      }
    };
    fetchAssignments();
  }, []);

  const applyFilters = async () => {
    const params = new URLSearchParams();

    if (rollNo.trim() !== "") params.append("rollNo", rollNo);

    if (dueDate) {
      const day = String(dueDate.getDate()).padStart(2, "0");
      const month = String(dueDate.getMonth() + 1).padStart(2, "0");
      const year = dueDate.getFullYear();
      const formattedDate = `${day}/${month}/${year}`;
      params.append("dueDate", formattedDate);
    }

    if (status) params.append("status", status);

    try {
      const res = await fetch(
        `http://localhost:3000/api/v1/assignment/filter?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      const result = await res.json();
      setFilter(result.data.collection || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (rollNo.trim() === "" && !dueDate && status === "") {
      setFilter(products);
    }
  }, [rollNo, status, dueDate, products]);

  const clearFilter = () => {
    setFilter(products);
    setRollNo("");
    setDueDate("");
    setStatus("");
  };

  const exportToExcel = () => {
    const dataToExport = filter.map((item) => ({
      "Book Title": item.copyId?.bookId?.title || "",
      "Student Name": item.studentId
        ? `${item.studentId.firstname} ${item.studentId.lastname}`
        : "",
      "Librarian Name": item.librarianId
        ? `${item.librarianId.firstname} ${item.librarianId.lastname}`
        : "",
      "Issue Date": item.issueDate
        ? new Date(item.issueDate).toLocaleDateString("en-GB")
        : "",
      "Due Date": item.issueDate
        ? new Date(
            new Date(item.issueDate).setDate(
              new Date(item.issueDate).getDate() + 7
            )
          ).toLocaleDateString("en-GB")
        : "",
      "Return Date": item.returnDate
        ? new Date(item.returnDate).toLocaleDateString("en-GB")
        : "",
      Status: item.status || "",
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Assignments");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const fileBlob = new Blob([excelBuffer], {
      type: "application/octet-stream",
    });
    saveAs(fileBlob, "BookAssignments.xlsx");
  };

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

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "10px",
            marginBottom: "1rem",
          }}
        >
          <div style={{ display: "flex", gap: "5px", alignItems: "center" }}>
            <IconField
              iconposition="left"
              style={{ width: "13rem", height: "2.5rem" }}
            >
              <InputIcon className="pi pi-filter"> </InputIcon>
              <InputText
                placeholder="Search with RollNo"
                style={{ width: "100%", height: "100%" }}
                value={rollNo}
                onChange={(e) => setRollNo(e.target.value)}
              />
            </IconField>

            <IconField>
              <Calendar
                className="calendar"
                placeholder="Select Due Date"
                value={dueDate}
                onChange={(e) => setDueDate(e.value)}
                dateFormat="dd/mm/yy"
                style={{ width: "11rem", height: "2.5rem" }}
              />
            </IconField>

            <IconField
              iconposition="left"
              style={{
                width: "13rem",
                height: "2.5rem",
                border: "1px solid #1e3f22",
                borderRadius: "7px",
              }}
            >
              <Dropdown
                className="dropdown"
                placeholder="Select Status"
                value={status}
                options={statusOptions}
                onChange={(e) => setStatus(e.value)}
                style={{ width: "100%", height: "100%" }}
              />
            </IconField>

            <Button
              icon="pi pi-filter-fill"
              className="filter"
              rounded
              aria-label="Filter"
              onClick={applyFilters}
            />
            <Button
              icon="pi pi-filter-slash"
              className="filter"
              rounded
              aria-label="Filter"
              onClick={clearFilter}
            />
          </div>

          <div>
            <Button
              label="Export to Excel"
              icon="pi pi-file-excel"
              className="addUser-excel"
              onClick={exportToExcel}
            />
          </div>
        </div>

        <div className="card">
          <DataTable value={filter} tableStyle={{ minWidth: "50rem" }}>
            <Column
              header="Book Title"
              body={(rowData) => rowData.copyId?.bookId?.title || ""}
            />
            <Column
              header="Student Name"
              body={(rowData) =>
                rowData.studentId
                  ? `${rowData.studentId.firstname} ${rowData.studentId.lastname}`
                  : ""
              }
            />
            <Column
              header="Librarian Name"
              body={(rowData) =>
                rowData.librarianId
                  ? `${rowData.librarianId.firstname} ${rowData.librarianId.lastname}`
                  : ""
              }
            />
            <Column
              header="Issue Date"
              body={(rowData) =>
                rowData.issueDate
                  ? new Date(rowData.issueDate).toLocaleDateString("en-GB")
                  : ""
              }
            />
            <Column
              header="Due Date"
              body={(rowData) =>
                rowData.issueDate
                  ? new Date(
                      new Date(rowData.issueDate).setDate(
                        new Date(rowData.issueDate).getDate() + 7
                      )
                    ).toLocaleDateString("en-GB")
                  : ""
              }
            />
            <Column
              header="Return Date"
              body={(rowData) =>
                rowData.returnDate
                  ? new Date(rowData.returnDate).toLocaleDateString("en-GB")
                  : "-"
              }
            />
            <Column field="status" header="Status" />
            <Column
              header="Action"
              body={(rowData) => actionbutton(rowData)}
              style={{ minWidth: "8rem" }}
            />
          </DataTable>
        </div>
      </div>
    </>
  );
}
