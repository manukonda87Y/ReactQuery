import InfiniteScroll from "react-infinite-scroll-component";
import { useToDoInfiniteQuery } from "../API/ToDo";
import { ToDo } from "../Models/JsonPlaceHolders";

const InfiniteToDos = () => {
  const { data, error, isLoading, fetchNextPage, hasNextPage } =
    useToDoInfiniteQuery({ pageSize: 50 });

  const todos: ToDo[] =
    (data?.pages && data.pages.length > 0 && data.pages.flat()) || [];
  const todosLength =
    data?.pages?.reduce((total, todo) => total + todo.length, 0) ?? 0;
  //console.log("toodos", todos);
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  return (
    <InfiniteScroll
      dataLength={todosLength}
      hasMore={!!hasNextPage}
      next={() => fetchNextPage()}
      loader={false}
    >
      <h1>Infinite Todos</h1>
      <ul className="list-group">
        {todos.map((todo) => (
          <li className="list-group-item" key={todo.id}>
            {todo.title}
          </li>
        ))}
        <p>Next page......</p>
      </ul>
      {/* <>
        <button
          disabled={isFetchingNextPage}
          className="btn btn-primary m-3"
          onClick={() => {
            fetchNextPage();
          }}
        >
          {isFetchingNextPage ? "Loading..." : "Load More"}
        </button>
      </> */}
    </InfiniteScroll>
  );
};

export default InfiniteToDos;
