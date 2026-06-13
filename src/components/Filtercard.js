import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../store/bookSlice";

export default function FilterCard() {
  const dispatch = useDispatch();
  const currentFilter = useSelector((state) => state.books.filter);

  const handleFilterClick = (filterType) => {
    dispatch(setFilter(filterType));
  };

  return (
    <div className="card">
      <h3 style={{textAlign:'center'}}>Filter Books</h3>
      <div className="filter-buttons">
         {["All", "Read", "Unread"].map((type) => (
          <button
            key={type}
            onClick={() => handleFilterClick(type)}
            className={currentFilter === type ? "active" : ""}
          >
            {type}
          </button>
        ))}
      </div>
    </div>
  );
}
