import React from "react";
import { Link } from "react-router-dom";

function Button({ text, to, className = "" }) {
  return (
    <Link to={to} className={`btn-comp ${className}`}>
      {text}
    </Link>
  );
}

export default Button;