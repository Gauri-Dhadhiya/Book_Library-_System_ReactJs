import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addBook, updateBook } from "../store/bookSlice";

export default function AddBook({ onClose, ExistingBook }) {
  const [bookForm, setBookForm] = useState({
    title: "",
    author: "",
    genre: "",
    isRead: false,
  });
  const dispatch = useDispatch();

  useEffect(() => {
  if (ExistingBook) {
    setBookForm(ExistingBook);
  }
}, [ExistingBook]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setBookForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (ExistingBook) dispatch(updateBook(bookForm));
    else dispatch(addBook(bookForm));
    onClose();
  };

  

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{ExistingBook ? "Edit Book" : "Add Book"}</h2>
        <form onSubmit={handleSubmit}>
          <label>
            Title:
            <input
              type="text"
              name="title"
              value={bookForm.title}
              onChange={handleInputChange}
              required
            />
          </label>
          <label>
            Author:
            <input
              type="text"
              name="author"
              value={bookForm.author}
              onChange={handleInputChange}
              required
            />
          </label>
          <label>
            Genre:
            <input
              type="text"
              name="genre"
              value={bookForm.genre}
              onChange={handleInputChange}
              required
            />
          </label>
          <label className="checkbox">
            <input
              type="checkbox"
              name="isRead"
              checked={bookForm.isRead}
              onChange={handleInputChange}
            />
            Read
          </label>
          <div className="button-group">
            <button type="submit" className="add-btn">
              {ExistingBook ? "Edit Book" : "Add Book"}
            </button>
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
