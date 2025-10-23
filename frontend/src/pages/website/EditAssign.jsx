import React, { useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { Button } from "primereact/button";
import "primeicons/primeicons.css";
import axios from "axios";
import { Calendar } from "primereact/calendar";
import { useNavigate, useParams } from "react-router-dom";
import "./../website/AddBookAssign.css";

function AssignBook() {
  const { id } = useParams();

  const [formData, setFormData] = useState({
    copyId: "",
    studentId: "",
    student: null,
    librarian: "",
    librarianId: "",
    rollNo: "",
    copycode: "",
    issueDate: new Date(),
    dueDate: new Date(),
    returnDate: null,
    status: "issued",
  });

  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("userData"));
    if (user && user.role === "librarian") {
      setFormData((prev) => ({
        ...prev,
        librarian: user.role,
        librarianId: user._id,
      }));
    }

    if (id) {
      axios
        .get(`http://localhost:3000/api/v1/assignment/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        })
        .then((res) => {
          console.log(res.data);
          const data = res.data.data.collection[0];
          if (!data) return;
          const newDueDate = new Date(data.issueDate);
          newDueDate.setDate(newDueDate.getDate() + 7);

          setFormData({
            copyId: data.copyId?._id || "",
            studentId: data.studentId?._id || "",
            rollNo: data.studentId?.rollNo || "",
            student: data.studentId || null,
            copycode: data.copyId?.copycode || "",
            bookCopy: data.copyId || null,
            librarian: data.librarianId?.role || user?.role || "",
            librarianId: data.librarianId?._id || user?._id || "",
            issueDate: new Date(data.issueDate),
            dueDate: newDueDate,
            status: data.status || "issued",
            returnDate: data.returnDate ? new Date(data.returnDate) : null,
          });
        })
        .catch((err) => {
          console.log("Error fetching Data", err);
        });
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("No token found. Please log in again.");
        return;
      }

      await axios.patch(
        `http://localhost:3000/api/v1/assignment/${id}`,
        {
          status: formData.status,
          returnDate: formData.returnDate,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Book assignment updated successfully!");
      navigate("/admin/bookassignment");
    } catch (err) {
      console.error("Error updating book assignment:", err);
      alert(err.response?.data?.message || "Update failed");
    }
  };

  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="card-box22">
      <div className="auth-right11">
        <div className="auth-card11">
          <h2>Update Book</h2>
          <br />

          <form className="form" onSubmit={handleSubmit}>
            <FloatLabel>
              <InputText value={formData.librarian} readOnly />
              <label>Librarian</label>
            </FloatLabel>
            <br />

            <FloatLabel>
              <InputText value={formData.rollNo} readOnly />
              <label>Enter Roll No</label>
            </FloatLabel>
            <br />
            {formData.student && (
              <>
                <FloatLabel>
                  <InputText value={formData.student.firstname} readOnly />
                  <label>First Name</label>
                </FloatLabel>
                <br />
                <FloatLabel>
                  <InputText value={formData.student.lastname} readOnly />
                  <label>Last Name</label>
                </FloatLabel>
                <br />
                <FloatLabel>
                  <InputText value={formData.student.email} readOnly />
                  <label>Email</label>
                </FloatLabel>
                <br />
              </>
            )}
            <FloatLabel>
              <InputText value={formData.copycode} readOnly />
              <label>Enter Copy Code</label>
            </FloatLabel>
            {formData.bookCopy && (
              <>
                <br />
                <FloatLabel>
                  <InputText value={formData.bookCopy.bookId?._id} readOnly />
                  <label>Book ID</label>
                </FloatLabel>
                <br />
                <FloatLabel>
                  <InputText value={formData.bookCopy.bookId?.title} readOnly />
                  <label>Title</label>
                </FloatLabel>
                <br />
                <FloatLabel>
                  <InputText
                    value={formData.bookCopy.bookId?.author}
                    readOnly
                  />
                  <label>Author</label>
                </FloatLabel>
                <br />
                <FloatLabel>
                  <InputText value={formData.bookCopy.bookId?.isbn} readOnly />
                  <label>ISBN</label>
                </FloatLabel>
                <br />
                <FloatLabel>
                  <InputText
                    value={formData.bookCopy.bookId?.category}
                    readOnly
                  />
                  <label>Category</label>
                </FloatLabel>
                <br />
                <FloatLabel>
                  <Calendar
                    value={formData.issueDate}
                    readOnlyInput
                    onChange={(e) => handleChange("issueDate", e.value)}
                    dateFormat="dd/mm/yy"
                  />
                  <label>Issue Date</label>
                </FloatLabel>
                <br />
                <FloatLabel>
                  <Calendar
                    value={formData.dueDate}
                    dateFormat="dd/mm/yy"
                    readOnlyInput
                  />
                  <label>Due Date</label>
                </FloatLabel>
                <br />
                <FloatLabel>
                  <InputText
                    value={formData.status || ""}
                    onChange={(e) => handleChange("status", e.target.value)}
                  />
                  <label>Status</label>
                </FloatLabel>
                <br />
                <FloatLabel>
                  <Calendar
                    value={formData.returnDate}
                    onChange={(e) => handleChange("returnDate", e.value)}
                    dateFormat="dd/mm/yy"
                    placeholder="Select Return Date"
                  />
                  <label>Return Date</label>
                </FloatLabel>
              </>
            )}
            <br />
            <Button label="Assign Book" type="submit" className="w-full" />
          </form>
        </div>
      </div>
    </div>
  );
}

export default AssignBook;
