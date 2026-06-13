import { createSlice } from "@reduxjs/toolkit";
import bookDetails from "../components/bookDetails";

const initialState = {
  books: bookDetails,
  filter: "All",
};

export const bookSlice = createSlice({
  name: "book",
  initialState,
  reducers: {
    addBook(state, action) {
      const lastBook = state.books[state.books.length - 1];
      const lastId = lastBook ? lastBook.id : 0;
      const newBook = { id: lastId + 1, ...action.payload };
      state.books.push(newBook);
    },
    deleteBook(state, action) {
      state.books = state.books.filter((book) => book.id !== action.payload);
    },
    updateBook(state, action) {
      const updatedBook = action.payload;
      const index = state.books.findIndex((book) => book.id === updatedBook.id);
      if (index !== -1) {
        state.books[index] = updatedBook;
      }
    },
    setFilter(state, action) {
      state.filter = action.payload;
    },
  },
});

export default bookSlice;
export const { addBook, deleteBook, updateBook, setFilter } = bookSlice.actions;
