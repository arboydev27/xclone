import React from "react";
import Link from "next/link";
import Image from "@/components/Image";
import Post from "@/components/Post";
import Comments from "@/components/Comments";

const StatusPage = () => {
  return (
    <div className="">
      <div className="flex items-center gap-8 sticky top-0 backdrop-blur-md p-4 z-10 bg-black/50">
        <Link href="/" className="">
          <Image src="icons/back.svg" alt="back" w={24} h={24} />
        </Link>
        <h1 className="font-bold text-lg">Post</h1>
      </div>
      <Post type="status" />
      <Comments />
    </div>
  );
};

export default StatusPage;
