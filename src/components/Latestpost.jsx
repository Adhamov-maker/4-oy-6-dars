import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Latestpostcard from "./Latestpostcard";
import Button from "./Button";

function Latestpost({name}) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const getPosts = async () => {
      try {
        const res = await fetch("https://blogify-oquvchi.vercel.app/api/posts");
        if (!res.ok) {
          throw new Error("Apida muammo bor");
        }
        const data = await res.json();

        setPosts(data.posts.slice(0, 3));
        toast.success("Ma'lumotlar muvaffaqiyatli yuklandi");
      } catch (error) {
        toast.error(error.message);
      }
    };

    getPosts();
  }, []);

  return (
    <div className="latestposts container">
      <div className="latestposts-header">
        <div>
          <h1>{name}</h1>
          <p>Check out our most recent articles</p>
        </div>
        <Button text="View All →" to="/posts" className="btn-view-all" />
      </div>
      <div className="latestpost">
        {posts.map((post) => (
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
        ))}
      </div>
    </div>
  );
}

export default Latestpost;
