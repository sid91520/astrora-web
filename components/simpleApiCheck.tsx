"use client"; // Add this if using App Router

import React, { useEffect, useState } from "react";
interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}
export default function SimpleApiCheck() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch("/api/hello");
        const data = await response.json();
        console.log("response", response, "data", data);

        if (data.success) {
          setPosts(data.data);
        } else {
          setError(data.error);
        }
      } catch (err) {
        setError("Failed to load posts");
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  if (loading) return <div className="p-8">Loading posts...</div>;
  if (error) return <div className="p-8 text-red-600">Error: {error}</div>;

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Posts ({posts.length})</h1>
      <div className="space-y-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="border rounded-lg p-4 hover:shadow-md transition"
          >
            <h2 className="text-xl font-semibold mb-2 capitalize">
              {post.title}
            </h2>
            <p className="text-gray-600">{post.body}</p>
            <p className="text-sm text-gray-400 mt-2">
              Post ID: {post.id} | User ID: {post.userId}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
