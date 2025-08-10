import {  useQuery } from "@tanstack/react-query";
import axios from "axios";

export interface IPosts {
  id: number;
  title: string;
  body: string;
}

const usePosts = () =>
  useQuery({
    queryKey: ["posts"],
    queryFn: async () =>
      await axios.get("https://jsonplaceholder.typicode.com/posts"),
  });
  
export default usePosts;
