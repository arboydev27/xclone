"use server";
import { imagekit } from "@/utils";

function buildPreTransform(
  type: "original" | "wide" | "square",
  width: number = 600,
  opts?: { smartFocus?: boolean }
) {
  const parts = [`w-${width}`];
  if (type === "square") parts.unshift("ar-1-1");
  else if (type === "wide") parts.unshift("ar-16-9");
  if (opts?.smartFocus) parts.push("fo-auto");
  return parts.join(",");
}

export const shareAction = async (
  formData: FormData,
  settings: { type: "original" | "wide" | "square"; sensitive: boolean }
) => {
  const file = formData.get("file") as File;
  //   const desc = formData.get("desc") as string;
  //   console.log(file, desc)

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const transformation = buildPreTransform(
    settings.type,
    600, // change to your card width if needed
    { smartFocus: false } // set to true to enable ImageKit smart focus
  );

  imagekit.upload(
    {
      file: buffer,
      fileName: file.name,
      folder: "/posts",
      ...(file.type.includes("image") && {
        transformation: {
          pre: transformation,
        },
      }),
      customMetadata: {
        sensitive: settings.sensitive,
      },
    },
    function (error, result) {
      if (error) console.log(error);
      else console.log(result);
    }
  );
};
