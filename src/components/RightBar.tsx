import React from "react";
import Search from "@/components/Search";
import Recommendations from "@/components/Recommendations";
import PopularTags from "@/components/PopularTags";

const RightBar = () => {
  return (
    <div className="">
      <Search />
      <Recommendations />
      <PopularTags />
    </div>
  );
};

export default RightBar;
