export default function ViewBook({ book, handleCloseViewCard }) {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Book Details</h2>
        <p>ID: {book.id}</p>
        <p>Title: {book.title}</p>
        <p>Author: {book.author}</p>
        <p>Status: {book.isRead ? "Read" : "UnRead"}</p>
        <button className="cancel-btn" onClick={(e) => handleCloseViewCard()}>
          Close
        </button>
      </div>
    </div>
  );
}
