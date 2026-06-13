import { useDispatch } from "react-redux";
import { deleteBook } from "../store/bookSlice";

export default function TableComponent({ onView, data , handleEditForm}) {
const dispatch=useDispatch()
const removeBook=(id)=>{
    dispatch(deleteBook(id));
}
  return (
    <table>
      <thead>
        <tr>
          <th>Id</th>
          <th>Title</th>
          <th>Author</th>
          <th>Genre</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {data.books.map((data) => (
          <tr key={data.id} onClick={() => onView(data)}>
            <td>{data.id}</td>
            <td>{data.title}</td>
            <td>{data.author}</td>
            <td>{data.genre}</td>
            <td>{data.isRead ? "Read" : "UnRead"}</td>
            <td>
              <button
                className="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleEditForm(data)
                }}
              >
                ✏️
              </button>
              <button onClick={(e) => {e.stopPropagation();
                removeBook(data.id)
              }}>🗑️</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
