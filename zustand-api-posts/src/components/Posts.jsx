import { useEffect } from "react";
import { usePostStore } from "../store/postStore";

function Posts() {
  const posts = usePostStore((state) => state.posts);
  const loading = usePostStore((state) => state.loading);
  const error = usePostStore((state) => state.error);
  const fetchPosts = usePostStore((state) => state.fetchPosts);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  if (loading) {
    return <p>Loading posts...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Latest Posts</h1>

      <ul className="space-y-3">
        {posts.map((post) => (
          <li key={post.id} className="border rounded-lg p-3">
            {post.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Posts;
