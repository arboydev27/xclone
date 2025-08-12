import React from "react";
import Post from "@/components/Post";
import Image from "@/components/Image";

const Comments = () => {
  return (
    <div className="">
      <form className="flex items-center justify-center gap-4 p-4">
        <div className="relative w-10 h-10 rounded-full overflow-hidden">
          <Image
            src="general/avatar.png"
            alt="Arboy Vega"
            w={100}
            h={100}
            tr={true}
          />
        </div>
        <input
          type="text"
          className="flex-1 bg-transparent outline-none p-2 text-xl"
          placeholder="Post your reply"
        />
        <button className="py-2 px-4 font-bold bg-white text-black rounded-full">
          Reply
        </button>
      </form>
      <Post />
      <Post />
      <Post />
      <Post />
      <Post />
      <Post />
    </div>
  );
};

export default Comments;
