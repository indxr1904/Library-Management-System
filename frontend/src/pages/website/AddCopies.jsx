import React, { useState } from "react";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { Button } from "primereact/button";
import "primeicons/primeicons.css";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "./../website/Addbook.css";

function AddCopies() {
  const { id } = useParams();
  const [bookId, setBookId] = useState(id);
  const [copycode, setCopyCode] = useState("");
  const [status, setStatus] = useState("");
  const navigate = useNavigate();

  const handleAddCopy = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`http://localhost:3000/api/v1/copies/`, {
        bookId,
        copycode,
        status,
      });

      // localStorage.setItem("token", res.data.token);

      alert("Book copy Added successfully ✅");
      navigate(`/admin/bookcopies/${bookId}`);
    } catch (err) {
      console.error(err);
      alert("Copy of book is not Added ❌");
    }
  };

  return (
    <div className="card-box1">
      <div className="auth-right1">
        <div className="auth-card1">
          <h2>Welcome to Plasma</h2>
          <p>Add Copy</p>
          <form onSubmit={handleAddCopy}>
            <FloatLabel>
              <InputText
                id="bookId"
                value={bookId}
                onChange={(e) => setBookId(e.target.value)}
              />
              <label htmlFor="bookId">Book Id</label>
            </FloatLabel>
            <br />
            <FloatLabel>
              <InputText
                id="copycode"
                value={copycode}
                onChange={(e) => setCopyCode(e.target.value)}
              />
              <label htmlFor="copycode">Copy Code</label>
            </FloatLabel>
            <br />
            <FloatLabel>
              <InputText
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              />
              <label htmlFor="status">Status</label>
            </FloatLabel>
            <br />

            <Button label="Submit" type="submit" className="w-full" />
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddCopies;
