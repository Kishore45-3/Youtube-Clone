import Feed from "../../components/Feed/Feed";
import Sidebar from "../../components/sidebar/Sidebar";
import "./Home.css";
import React, { useState } from "react";

function Home({ sidebar }) {
  const [category, setCategory] = useState(0);

  return (
    <>
      <Sidebar
        sidebar={sidebar}
        category={category}
        setCategory={setCategory}
      />
      <div className={`container ${sidebar ? "" : "large-container"}`}>
        <Feed category={category} />
      </div>
    </>
  );
}

export default Home;
