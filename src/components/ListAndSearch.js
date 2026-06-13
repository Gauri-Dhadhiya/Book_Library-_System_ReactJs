import { useState } from "react";
import AddBook from "./AddBook";
import FilterCard from "./Filtercard";
import ViewBook from "./ViewBook";
import TableComponent from "./TableComponent";
import { useSelector } from "react-redux";
import selectFilteredBooks from "../store/selectFilteredBooks";

export default function ListAndSearch() {
  const [showAddBookForm, setAddBookForm] = useState(false);
  const [showViewBookCard, setShowViewBookCard] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [editBook, setEditBook] = useState(null);

  const filteredBooks = useSelector(selectFilteredBooks);

  const handleViewBook = (book) => {
    setSelectedBook(book);
    setShowViewBookCard(true);
  };

  const handleCloseViewCard = () => {
    setShowViewBookCard(false);
    setSelectedBook(null);
  };

  const handleOpenForm = () => {
    setEditBook(null);
    setAddBookForm(true);
  };
  const handleCloseForm = () => {
    setAddBookForm(false);
  };

  const handleBookEdit = (book) => {
    setEditBook(book);
    setAddBookForm(true);
  };

  return (
    <div>
      <FilterCard />

      <button className="addButton" onClick={handleOpenForm}>
        Add Book
      </button>
      {showAddBookForm && (
        <div className="modal">
          <AddBook onClose={handleCloseForm} ExistingBook={editBook} />
        </div>
      )}
      <TableComponent
        onView={handleViewBook}
        data={{ books: filteredBooks }}
        handleEditForm={handleBookEdit}
      />

      {showViewBookCard && selectedBook && (
        <div className="modal">
          <ViewBook
            book={selectedBook}
            handleCloseViewCard={handleCloseViewCard}
          />
        </div>
      )}
    </div>
  );
}
