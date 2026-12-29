import React from "react";
import { photoUrl } from "@/data/photos";

const widths = [400, 800, 1200, 1920];

export default function Photo({ photo, sizes = "100vw", eager = false, alt = photo.alt, ...props }) {
  return (
    <img
      src={photoUrl(photo, 1200)}
      srcSet={
        photo.resizable
          ? widths.map((w) => `${photoUrl(photo, w)} ${w}w`).join(", ")
          : undefined
      }
      sizes={photo.resizable ? sizes : undefined}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      style={photo.position ? { objectPosition: photo.position } : undefined}
      {...props}
    />
  );
}
