import React, { useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { Button } from "primereact/button";
import "primeicons/primeicons.css";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "./../website/Adduser.css";

function EditCopy() {
  const { id } = useParams();

  const [bookId, setBookId] = useState("");
  const [copycode, setCopyCode] = useState("");
  const [status, setStatus] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:3000/api/v1/copies/${id}`).then((res) => {
      const book = res.data.data.copy;
      setBookId(book.bookId),
        setCopyCode(book.copycode),
        setStatus(book.status);
    });
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.patch(`http://localhost:3000/api/v1/copies/${id}`, {
        bookId,
        copycode,
        status,
      });

      alert("Updated successful ✅");
      navigate(`/admin/bookcopies/${bookId}`);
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
            <p>Update Copy</p>

            <form onSubmit={handleUpdate}>
              <FloatLabel>
                <InputText
                  id="bookId"
                  value={bookId}
                  onChange={(e) => setBookId(e.target.value)}
                />
                <label htmlFor="bookId">BookId</label>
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

              <Button label="Update" type="submit" className="w-full" />
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default EditCopy;
