import React, { useState } from "react";
import Postshero from "../../components/Postshero";
import Allposts from "../../components/Allposts";

function Posts() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="container posts">
      <Postshero searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <Allposts searchQuery={searchQuery} />
    </div>
  );
}

export default Posts;
