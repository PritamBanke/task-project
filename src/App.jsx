import { useEffect, useState } from "react";
import Card from "./Components/Card";
import "./App.css";

const PER_PAGE = 6;

function App() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      fetch("https://jsonplaceholder.typicode.com/posts")
        .then(res => res.json())
        .then(data => {
          setPosts(data);
          setLoading(false);
        });
    },);
  }, []);

  const start = (page - 1) * PER_PAGE;
  const end = start + PER_PAGE;
  const visible = posts.slice(start, end);

  const deletePost = (id) => {
    const index = posts.findIndex(p => p.id === id);
    const newPosts = [...posts];
    newPosts.splice(index, 1);   // real delete
    setPosts(newPosts);
  };

  if (loading) return <h2 className="loading">Loading...</h2>;

  return (
    <div className="container">
      <h1>Posts</h1>

      <div className="grid">
        {visible.map(post => (
          <Card
            key={post.id}
            post={post}
            onDelete={deletePost}
          />
        ))}
      </div>

      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Prev
        </button>

        {[1,2,3].map(p => (
          <button
            key={p}
            className={page === p ? "active" : ""}
            onClick={() => setPage(p)}
          >
            {p}
          </button>
        ))}

        <button
          disabled={end >= posts.length}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;