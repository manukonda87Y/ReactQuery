import { useState } from "react";
import useToDoQuery from "../API/ToDo";

const ToDos = () => {
  const [pageNumber, setPageNumber] = useState(1);
  const PagginData = { pageNumber: pageNumber, pageSize: 10 };
  const { data, error, isLoading } = useToDoQuery(PagginData);
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  return (
    <>
      <h1>To Dos</h1>
      <ul className="list-group">
        {data &&
          data.map((todo, index) => (
            <li key={index} className="list-group-item">
              {todo.title}
            </li>
          ))}
      </ul>
      <div className="mt-3">
        <button className="btn btn-primary" disabled={pageNumber == 1} onClick={() => setPageNumber(pageNumber - 1)}>
          Prev
        </button>
        <button
          className="btn btn-primary ms-2"
          onClick={() => setPageNumber(pageNumber + 1)}
        >
          Next
        </button>
      </div>
    </>
  );
};

export default ToDos;
