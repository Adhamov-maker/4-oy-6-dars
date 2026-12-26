import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Latestpostcard from "../../components/Latestpostcard";
import Latestpost from "../../components/Latestpost";

function PostDetall() {
  let [post, setPost] = useState({});
  let { id } = useParams();

  useEffect(() => {
    async function getPost() {
      try {
        let res = await fetch(
          `https://blogify-oquvchi.vercel.app/api/posts/${id}`,
        );
        if (!res.ok) {
          throw new Error("api da muammo");
        }
        let data = await res.json();
        setPost(data.post);
      } catch (error) {
        console.log(error);
      }
    }
    getPost();
  }, [id]);

  return (
    <div className="container postdetail">
      <Link className="back-link" to={"/posts"}>
        ← Back to Posts
      </Link>
      <div className="info">
        {post.category && (
          <span className="postdetail-category">{post.category}</span>
        )}
        <h1>{post.title}</h1>
        <div className="author">
          <div className="author-item">
            <img src="/author-img.png" alt="author img" />
            <span>{post.author}</span>
          </div>
          <div className="author-item">
            <img src="/calendar.png" alt="calendar" />
            <span>
              {post.updatedAt
                ? new Date(post.updatedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })
                : ""}
            </span>
          </div>
        </div>
        {post.image && (
          <img className="postdetail-image" src={post.image} alt={post.title} />
        )}

        <h3 className="postdetail-excerpt">{post.excerpt}</h3>
        <div className="postdetail-content">
          {post.content?.split(/\r?\n/).map((line, index) => {
            const trimmed = line.trim();
            if (!trimmed) return null;
            if (trimmed.startsWith("### ")) {
              return <h3 key={index}>{trimmed.slice(4)}</h3>;
            }
            if (trimmed.startsWith("## ")) {
              return <h2 key={index}>{trimmed.slice(3)}</h2>;
            }
            if (trimmed.startsWith("# ")) {
              return <h2 key={index}>{trimmed.slice(2)}</h2>;
            }
            return <p key={index}>{trimmed}</p>;
          })}
        </div>
      </div>
      <br />
      <Latestpost name={"Related Posts"} />
    </div>
  );
}

export default PostDetall;
