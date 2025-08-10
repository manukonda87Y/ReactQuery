import usePosts from "../API/Posts";
import type { IPosts } from "../API/Posts";
const Posts = () => {
  const { data, error } = usePosts();
  const Posts = data?.data || [];
  console.log("POSTS", data?.data, error?.message);
  return (
    <>
      <h1>Posts</h1>
      <ul>
        {Posts.map((post: IPosts) => (
          <li key={post.id}>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </>
  );
};

export default Posts;
