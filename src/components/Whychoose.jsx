import React from "react";
import { parts } from "../data/whychoosedata";
import Whychoosecard from "./Whychoosecard";

function Whychoose() {
  return (
    <div className="section-whychoose container">
      <h2>Why Choose Blogify?</h2>
      <p>
        Built with modern technologies and best practices to provide the best
        blogging <br /> experience.
      </p>
      <div className="whychoose-cards">
        {parts.map((item) => {
          return (
            <Whychoosecard
              key={item.id}
              img={item.img}
              title={item.title}
              text={item.text}
            />
          );
        })}
      </div>
    </div>
  );
}

export default Whychoose;
