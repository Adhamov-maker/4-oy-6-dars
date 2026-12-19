import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Latestpostcard from "./Latestpostcard";

function Allposts({ searchQuery = "" }) {
  const [posts, setPosts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Technology", "Productivity", "Design"];

  useEffect(() => {
    const getPosts = async () => {
      try {
        const res = await fetch("https://blogify-oquvchi.vercel.app/api/posts");
        if (!res.ok) {
          throw new Error("Apida muammo bor");
        }
        const data = await res.json();

        setPosts(data.posts);
        toast.success("Ma'lumotlar muvaffaqiyatli yuklandi");
      } catch (error) {
        toast.error(error.message);
      }
    };

    getPosts();
  }, []);

  const query = searchQuery.trim().toLowerCase();

  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" ||
      post.category?.toLowerCase() === selectedCategory.toLowerCase();

    const matchesSearch =
      !query ||
      post.title?.toLowerCase().includes(query) ||
      post.excerpt?.toLowerCase().includes(query) ||
      post.category?.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      
      <div className="categories" role="tablist">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={selectedCategory === category}
            className={`category-btn ${
              selectedCategory === category ? "active" : ""
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Filtrlangan postlar */}
      <div className="latestpost allpost">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <div className="post-card" key={post.id}>
              <Latestpostcard
                id={post.id}
                title={post.title}
                image={post.image}
                excerpt={post.excerpt}
                updatedAt={post.updatedAt}
                category={post.category}
              />
            </div>
          ))
        ) : (
          <p className="no-posts">No posts found.</p>
        )}
      </div>
    </div>
  );
}

export default Allposts;