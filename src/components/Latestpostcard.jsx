import React from "react";
import { Link } from "react-router-dom";

function formatCardDate(dateStr) {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function Latestpostcard({ id, title, image, excerpt, updatedAt, category }) {
  return (
    <div>
      <div className="post-image-wrap">
        <img className="post-image" src={image} alt={title || "post image"} />
        {category && <span className="post-card-badge">{category}</span>}
      </div>
      <div className="post-detail">
        <div className="date">
          <img src="/calendar.png" alt="calendar" />
          <span>{formatCardDate(updatedAt)}</span>
        </div>
        <h3>{title}</h3>
        <p>{excerpt}</p>
        <Link className="read-more-link" to={`/posts/${id}`}>
          Read more →
        </Link>
      </div>
    </div>
  );
}

export default Latestpostcard;
