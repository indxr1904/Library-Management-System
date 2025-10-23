import { useEffect, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import "./../../styles/Usermanagement.css";

export default function StudentDashboard() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/v1/assignment", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => res.json())
      .then((result) => {
        console.log(result);
        setProducts(result.data.collection) || [];
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      <div className="card flex justify-content-center mb-4">
        <p className="text-lg font-semibold"></p>
      </div>

      <div className="card-box">
        <div className="card">
          <DataTable value={products} tableStyle={{ minWidth: "50rem" }}>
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
          </DataTable>
        </div>
      </div>
    </>
  );
}
