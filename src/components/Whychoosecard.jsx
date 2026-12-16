import React from "react";
import { parts } from "../data/whychoosedata";


function Whychoosecard({ img, title, text }) {
  return (
    <div className="whychoose-card">
      <div className="mini-card"><img src={img} alt="rasm" /></div>
      <h4>{title}</h4>
      <p>{text}</p>
    </div>
  );
}

export default Whychoosecard;
