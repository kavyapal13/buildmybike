import React from "react";

// Keep a compact JPEG available even when the photo request fails.
const photos = import.meta.glob("./mobile/*.jpg", {
  eager: true,
  query: "?inline",
  import: "default",
});

export default function Photo({ src, loading, ...props }) {
  const fallback = photos["./mobile" + src.replace(/\.webp$/, ".jpg")];
  const mobile = window.matchMedia("(max-width: 900px)").matches;
  const offline =
    location.protocol === "file:" || location.protocol === "about:";
  return (
    <img
      {...props}
      src={
        offline
          ? window.offlineFiles?.[src] || fallback || src
          : mobile && fallback
            ? fallback
            : src
      }
      loading={mobile || offline ? "eager" : loading}
      onError={({ currentTarget }) => {
        if (fallback && currentTarget.src !== fallback)
          currentTarget.src = fallback;
      }}
    />
  );
}
