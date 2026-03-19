import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

type Post = {
  id: number;
  title: string;
  body: string;
};

async function createPost(newPost: { title: string; body: string }) {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    body: JSON.stringify(newPost),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  });

  return res.json();
}

function MutationExample() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const { mutate, data: posts } = useMutation({ mutationFn: createPost });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newPost = { title, body };

    try {
      const data = await createPost(newPost);
      console.log("Created Post:", data);

      // reset form
      setTitle("");
      setBody("");
    } catch (error) {
      console.error("Error creating post:", error);
    }
  };

  return (
    <div className="section">
      <h2>2. Mutations</h2>
      <p>Mutations are used to create, update, or delete data.</p>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Post title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Post body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <button onClick={() => mutate({ title, body })} type="submit">
          Create Post
        </button>

        {posts &&
          posts.map((post: Post) => (
            <div key={post.id} className="card">
              <h4>{post.title}</h4>
              <p>{post.body}</p>
            </div>
          ))}
      </form>
    </div>
  );
}

export default MutationExample;
