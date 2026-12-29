import React from "react";

const srcSet = (files) => files.map((f) => `${f.src} ${f.width}w`).join(", ");

// `crop` picks which copies the browser may download:
//   "portrait"   3:4 crop, for cards and tiles
//   "full"       the whole frame, for wide boxes
//   "responsive" 3:4 crop below the lg breakpoint, whole frame above it
// `sizes` is the width the photo is drawn at. For "responsive" it describes the
// whole frame; the crop always fills the screen width.
export default function Photo({
  photo,
  crop = "portrait",
  sizes = "100vw",
  eager = false,
  alt = photo.alt,
  ...props
}) {
  const files = crop === "portrait" ? photo.portrait : photo.full;

  const img = (
    <img
      sizes={sizes}
      srcSet={srcSet(files)}
      src={files.at(-1).src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding={eager ? undefined : "async"}
      style={{ objectPosition: photo.position }}
      // React 18 only passes this attribute through in lowercase.
      {...(eager && { fetchpriority: "high" })}
      {...props}
    />
  );

  if (crop !== "responsive") return img;

  return (
    <picture className="contents">
      <source
        media="(max-width: 1023px)"
        type="image/avif"
        srcSet={srcSet(photo.portraitAvif)}
        sizes="100vw"
      />
      <source media="(max-width: 1023px)" srcSet={srcSet(photo.portrait)} sizes="100vw" />
      {img}
    </picture>
  );
}
