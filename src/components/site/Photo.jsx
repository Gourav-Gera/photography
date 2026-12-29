import React from "react";

export default function Photo({ photo, eager = false, alt = photo.alt, ...props }) {
  return (
    <img
      src={photo.src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      style={photo.position ? { objectPosition: photo.position } : undefined}
      // React 18 only passes this attribute through in lowercase.
      {...(eager && { fetchpriority: "high" })}
      {...props}
    />
  );
}
