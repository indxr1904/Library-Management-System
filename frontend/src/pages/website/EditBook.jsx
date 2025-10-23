import React, { useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { Button } from "primereact/button";
import "primeicons/primeicons.css";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "./../website/Adduser.css";

function EditBook() {
  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [isbn, setIsbn] = useState("");
  const [category, setCategory] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:3000/api/v1/books/${id}`).then((res) => {
      const book = res.data.data.book;
      setTitle(book.title), setAuthor(book.author), setIsbn(book.isbn);
      setCategory(book.category);
    });
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.patch(`http://localhost:3000/api/v1/books/${id}`, {
        title,
        author,
        isbn,
        category,
      });

      alert("Updated successful ✅");
      navigate("/admin/bookmanagement");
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
            <p>Update Book</p>

            <form onSubmit={handleUpdate}>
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
                />
                <label htmlFor="category">Category</label>
              </FloatLabel>

              <Button label="Update" type="submit" className="w-full" />
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default EditBook;
