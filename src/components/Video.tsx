"use client";
import { Video } from "@imagekit/next";

const urlEndpoint = process.env.NEXT_PUBLIC_URL_ENDPOINT;

type CustomVideoType = {
  src: string;
  className?: string;
};

const CustomVideo = ({ src, className }: CustomVideoType) => {
  return (
    <Video
      urlEndpoint={urlEndpoint}
      className={className}
      src={src}
      transformation={[
        {
          width: "1920",
          height: "1080",
          quality: 90,
          // raw: "l-text,i-Imagekit,fs-100,co-white,l-end",
        },
        {
          overlay: {
            type: "text",
            text: "Arboy Vega",
            transformation: [
              { fontSize: 100, fontColor: "FFFFFF" }, // Specify font size and color of the text
            ],
          },
        },
      ]}
      controls
    />
  );
};

export default CustomVideo;
