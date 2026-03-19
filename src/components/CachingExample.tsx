import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

type Post = {
  id: number;
  title: string;
  body: string;
};

function PostList() {
  const { data, isLoading, isFetching } = useQuery<Post[]>({
    queryKey: ["posts"],
    queryFn: async () => {
      const res = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=5",
      );
      return res.json();
    },
    staleTime: 0,
    // gcTime: 1000 * 5,
  });

  return (
    <div>
      {isLoading && <p>Loading...</p>}
      {isFetching && <p>Background fetching...</p>}

      {data &&
        data.map((post) => (
          <div key={post.id} className="card">
            <p>{post.title}</p>
          </div>
        ))}
    </div>
  );
}

function CachingExample() {
  const [show, setShow] = useState(true);

  return (
    <div className="section">
      <h2>3. Caching</h2>

      <p>
        Toggle this component off and on to show that TanStack Query keeps data
        in cache.
      </p>

      <button onClick={() => setShow(!show)}>
        {show ? "Unmount Component" : "Mount Component"}
      </button>

      {show && <PostList />}
    </div>
  );
}

export default CachingExample;
