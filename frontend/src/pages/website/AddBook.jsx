import React, { useState } from "react";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { Button } from "primereact/button";
import "primeicons/primeicons.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./../website/Addbook.css";

function AddBook() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [isbn, setIsbn] = useState("");
  const [category, setCategory] = useState("");

  const navigate = useNavigate();

  const handleAddBook = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3000/api/v1/books", {
        title,
        author,
        isbn,
        category,
      });

      // localStorage.setItem("token", res.data.token);

      alert("Book Added successfully ✅");
      navigate("/admin/bookmanagement");
    } catch (err) {
      console.error(err);
      alert("Book not Added ❌");
    }
  };

  return (
    <>
      <div className="card-box2">
        <div className="auth-right1">
          <div className="auth-card1">
            <h2>Welcome to Plasma</h2>
            <p>Add Book</p>

            <form onSubmit={handleAddBook}>
              <FloatLabel>
                <InputText
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <label htmlFor="title">Title</label>
              </FloatLabel>
              <br />
              <FloatLabel>
                <InputText
                  id="author"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                />
                <label htmlFor="author">Author</label>
              </FloatLabel>
              <br />
              <FloatLabel>
                <InputText
                  id="isbn"
                  value={isbn}
                  onChange={(e) => setIsbn(e.target.value)}
                />
                <label htmlFor="isbn">Isbn</label>
              </FloatLabel>
              <br />
              <FloatLabel>
                <InputText
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  togglemask
                />
                <label htmlFor="category">Caterory</label>
              </FloatLabel>
              <br />

              <Button label="Submit" type="submit" className="w-full" />
            </form>
            <br />
          </div>
        </div>
      </div>
    </>
  );
}

export default AddBook;
