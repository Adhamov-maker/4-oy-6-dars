import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Latestpostcard from "./Latestpostcard";

function Allposts({ searchQuery = "" }) {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState(["All"]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const getPostsAndCategories = async () => {
      try {
        const [postsRes, catsRes] = await Promise.all([
          fetch("https://blogify-oquvchi.vercel.app/api/posts?limit=100"),
          fetch("https://blogify-oquvchi.vercel.app/api/categories"),
        ]);

        if (!postsRes.ok) {
          throw new Error("Apida muammo bor");
        }
        const postsData = await postsRes.json();
        setPosts(postsData.posts || []);

        if (catsRes.ok) {
          const catsData = await catsRes.json();
          const list = Array.isArray(catsData)
            ? catsData
            : catsData.categories || [];
          const names = list.map((c) => (typeof c === "string" ? c : c.name));
          if (names.length > 0) {
            setCategories(["All", ...names]);
          }
        }
      } catch (error) {
        toast.error(error.message);
      }
    };

    getPostsAndCategories();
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