import React from "react";
import Hero from "../../components/Hero";
import Whychoose from "../../components/Whychoose";
import Latestpost from "../../components/Latestpost";

function Home() {
  return (
    <div>
      <Hero />
      <Whychoose />
      <Latestpost name={"Latest Posts"} />
    </div>
  );
}

export default Home;
