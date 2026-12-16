import React from "react";
import Button from "./Button";

function Hero() {
  return (
    <div className="hero1">
      <div className="hero container">
        <div className="hero-about">
          <h1>
            Create, Read, <span>Inspire</span>.
          </h1>
          <p>
            Discover stories written by amazing people. Share <br />
            your knowledge and inspire others with your unique <br />
            perspective.
          </p>
          <div className="hero-btns">
            <Button
              text="Explore Posts →"
              to="/posts"
              className="btn-primary"
            />
            <Button text="Get Started" to="/login" className="btn-secondary" />
          </div>
        </div>
        <img src="./hero_img.png" alt="hero img" />
      </div>
    </div>
  );
}

export default Hero;
