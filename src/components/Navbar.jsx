import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar container">
      <div className="logo">
        <img src="./logo.png" alt="logo" />
        <h3 className="logo-name">Blogify</h3>
      </div>
      <div className="navbar-menu">
        <Link className="navbar-link" to={"/"}>
          Home
        </Link>
        <Link className="navbar-link" to={"/posts"}>
          Posts
        </Link>
        <Link className="navbar-btn" to={"/auth"}>
          Login
        </Link>
      </div>
    </div>
  );
}

export default Navbar;
