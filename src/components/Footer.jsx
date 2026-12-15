import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <div className="footer container">
      <div className="brand">
        <div className="logo">
          <img src="./logo.png" alt="logo" />
          <h3 className="logo-name">Blogify</h3>
        </div>
        <p className="logo-p">
          Create, read, and inspire. Discover amazing stories written by
          talented creators from around the world.
        </p>
      </div>
      <div className="section-links">
        <h1>Quick Links</h1>
        <div className="links">
          <Link to={"/"} className="link">
            Home
          </Link>
          <Link to={"/posts"} className="link">
            Posts
          </Link>
          <Link to={"/auth"} className="link">
            Login
          </Link>
        </div>
      </div>
      <div className="section-connect">
        <h1>Connect</h1>
        <img src="./connects.png" alt="connects" />
      </div>
      <br />
    </div>
  );
}

export default Footer;
