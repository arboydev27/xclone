"use client";
import React from "react";
import { Image } from "@imagekit/next";

type CustomImageType = {
  src: string;
  w: number;
  h: number;
  alt: string;
  className?: string;
  tr?: boolean; // Optional prop for transformation
};

const urlEndpoint = process.env.NEXT_PUBLIC_URL_ENDPOINT;

const CustomImage = ({ src, w, h, alt, className, tr }: CustomImageType) => {
  return (
    <Image
      urlEndpoint={urlEndpoint}
      src={src}
      width={w}
      height={h}
      // transformation={[{ width: w, height: h }]}
      {...(tr
        ? { transformation: [{ width: `${w}`, height: `${h}` }] }
        : { width: w, height: h })}
      // lqip={{ active: true, quality: 20 }}
      alt={alt}
      className={className}
    />
  );
};

export default CustomImage;
