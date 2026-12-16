import React from "react";
import { Link } from "react-router-dom";

function Latestpostcard({ id, title, image, excerpt, updatedAt }) {
  return (
    <div>
      <img className="post-image" src={image} alt="post image" />
      <div className="post-detail">
        <div className="date">
          <img src="./calendar.png" alt="calendar image" />
          {updatedAt}
        </div>
        <h3>{title}</h3>
        <p>{excerpt}</p>
        <Link to={`/posts/${id}`}>Read more →</Link>
      </div>
    </div>
  );
}

export default Latestpostcard;
