import React from "react";

function Postshero({ searchQuery, setSearchQuery }) {
  return (
    <div className="PostsHero">
      <div className="PostsHero-inner container">
        <h1>Explore Our Posts</h1>
        <p>
          Discover amazing content from talented writers across various topics
        </p>

        <form className="searchhero" onSubmit={(e) => e.preventDefault()}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#9ca3af"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search posts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>
      </div>
    </div>
  );
}

export default Postshero;