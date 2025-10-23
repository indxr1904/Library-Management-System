import React, { useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { Button } from "primereact/button";
import "primeicons/primeicons.css";
import axios from "axios";
import { Calendar } from "primereact/calendar";
import { useNavigate } from "react-router-dom";
import "./../website/AddBookAssign.css";

function AssignBook() {
  const [copyId, setCopyId] = useState("");
  const [bookId, setBookId] = useState(""); // ✅ you forgot to define bookId
  const [studentId, setStudentId] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [student, setStudent] = useState(null);
  const [copycode, setCopyCode] = useState("");
  const [bookCopy, setBookCopy] = useState(null);
  const [bookDetails, setBookDetails] = useState(null);
  const [librarian, setLibrarian] = useState("");
  const [librarianId, setLibrarianId] = useState("");
  const [error, setError] = useState("");
  const [error1, setError1] = useState("");
  const [issueDate, setIssueDate] = useState(new Date());
  const [dueDate, setDueDate] = useState(new Date());

  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("userData"));
    if (user && user.role === "librarian") {
      setLibrarian(user.role);
      setLibrarianId(user._id);
    }

    const newDueDate = new Date(issueDate);
    newDueDate.setDate(issueDate.getDate() + 7);
    setDueDate(newDueDate);
  }, [issueDate]);

  const handleRollNoChange = async (e) => {
    const value = e.target.value;
    setRollNo(value);
    setStudent(null);
    setError("");

    if (!value.trim()) return;

    try {
      const res = await axios.post(
        "http://localhost:3000/api/v1/users/studentdetail",
        { rollNo: value }
      );
      setStudent(res.data.user);
      setStudentId(res.data.user._id);
    } catch (err) {
      console.error(err);
      setError("Roll No not found in the database");
    }
  };

  const handleCopycodeChange = async (e) => {
    const value = e.target.value;
    setCopyCode(value);
    setBookCopy(null);
    setBookDetails(null);
    setError1("");

    if (!value.trim()) return;

    try {
      const res = await axios.post(
        "http://localhost:3000/api/v1/copies/bookdetails",
        { copycode: value }
      );

      if (res.data.status === "success") {
        // ✅ Check if book copy is already issued
        if (res.data.data.bookCopies.status === "issued") {
          setError1("Book is already assigned to a student");
          return;
        }

        setBookCopy(res.data.data.bookCopies);
        setBookDetails(res.data.data.bookDetails);
        setCopyId(res.data.data.bookCopies._id);
        setBookId(res.data.data.bookDetails._id);
      } else {
        setError1("Copycode not found");
      }
    } catch (err) {
      console.error(err);
      setError1("CopyCode not found");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError1("");

    const token = localStorage.getItem("token");

    try {
      const res = await axios.post(
        "http://localhost:3000/api/v1/assignment",
        {
          bookId,
          copyId,
          studentId,
          librarianId,
          issueDate,
          dueDate,
          status: "issued",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data.status === "fail") {
        setError1(res.data.message);
        return;
      }

      // ✅ don’t overwrite token unless backend sends one
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }

      navigate("/admin/bookassignment");
    } catch (err) {
      console.error(err);
      setError1("Something went wrong while assigning the book");
    }
  };

  return (
    <div className="card-box22">
      <div className="auth-right11">
        <div className="auth-card11">
          <h2>Assign Book</h2>
          <br />

          <form onSubmit={handleSubmit}>
            <FloatLabel>
              <InputText value={librarian} readOnly />
              <label>Librarian</label>
            </FloatLabel>
            <br />

            <FloatLabel>
              <InputText value={rollNo} onChange={handleRollNoChange} />
              <label>Enter Roll No</label>
              {error && (
                <p style={{ color: "red", margin: "4px", textAlign: "left" }}>
                  {error}
                </p>
              )}
            </FloatLabel>
            <br />
            {student && (
              <>
                <FloatLabel>
                  <InputText value={student.firstname} readOnly />
                  <label>First Name</label>
                </FloatLabel>
                <br />
                <FloatLabel>
                  <InputText value={student.lastname} readOnly />
                  <label>Last Name</label>
                </FloatLabel>
                <br />
                <FloatLabel>
                  <InputText value={student.email} readOnly />
                  <label>Email</label>
                </FloatLabel>
                <br />
              </>
            )}
            <FloatLabel>
              <InputText value={copycode} onChange={handleCopycodeChange} />
              <label>Enter Copy Code</label>
              {error1 && (
                <p style={{ color: "red", margin: "4px", textAlign: "left" }}>
                  {error1}
                </p>
              )}
            </FloatLabel>
            {bookCopy && bookDetails && !error1 && (
              <>
                <br />
                <FloatLabel>
                  <InputText value={bookCopy.bookId} readOnly />
                  <label>Book ID</label>
                </FloatLabel>
                <br />
                <FloatLabel>
                  <InputText value={bookCopy.status} readOnly />
                  <label>Status</label>
                </FloatLabel>
                <br />
                <FloatLabel>
                  <InputText value={bookDetails.title} readOnly />
                  <label>Title</label>
                </FloatLabel>
                <br />
                <FloatLabel>
                  <InputText value={bookDetails.author} readOnly />
                  <label>Author</label>
                </FloatLabel>
                <br />
                <FloatLabel>
                  <InputText value={bookDetails.isbn} readOnly />
                  <label>ISBN</label>
                </FloatLabel>
                <br />
                <FloatLabel>
                  <InputText value={bookDetails.category} readOnly />
                  <label>Category</label>
                </FloatLabel>
                <br />
                <FloatLabel>
                  <Calendar
                    value={issueDate}
                    onChange={(e) => setIssueDate(e.value)}
                    dateFormat="dd/mm/yy"
                  />
                  <label>Issue Date</label>
                </FloatLabel>
                <br />
                <FloatLabel>
                  <Calendar
                    value={dueDate}
                    dateFormat="dd/mm/yy"
                    readOnlyInput
                  />
                  <label>Due Date</label>
                </FloatLabel>
                <br />
                <FloatLabel>
                  <InputText value="issued" readOnly />
                  <label>Book Issued</label>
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
