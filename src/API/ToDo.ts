import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { InfiniteQuery, Pagging, ToDo } from "../Models/JsonPlaceHolders";
import axios from "axios";
const useToDoQuery = ({ pageNumber, pageSize }: Pagging) =>
  useQuery<ToDo[], Error>({
    queryKey: ["todos", pageNumber],
    queryFn: async ({}) =>
      (
        await axios.get<ToDo[]>("https://jsonplaceholder.typicode.com/todos", {
          params: { _start: pageNumber, _limit: pageSize },
        })
      ).data,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
export default useToDoQuery;

export const useToDoInfiniteQuery = ({ pageSize }: InfiniteQuery) =>
  useInfiniteQuery({
    queryKey: ["infiniteTodos", pageSize],
    queryFn: async ({ pageParam }) =>
      (
        await axios.get("https://jsonplaceholder.typicode.com/todos", {
          params: { _start: pageParam, _limit: pageSize },
        })
      ).data,
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.length > 0 ? allPages.length + 1 : undefined;
    },
  });
