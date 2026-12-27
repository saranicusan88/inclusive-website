import { useState, type ImgHTMLAttributes } from "react";

type Props = ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string };

export default function LoadingImage({ src, alt, ...props }: Props) {
  const [loadedSrc, setLoadedSrc] = useState("");
  const [failedSrc, setFailedSrc] = useState("");

  if (failedSrc === src) {
    return <span className="image-error" aria-hidden={alt === ""}>Imagine indisponibilă. {alt}</span>;
  }

  return (
    <img
      {...props}
      src={src}
      alt={alt}
      data-loading={loadedSrc !== src}
      onLoad={() => setLoadedSrc(src)}
      onError={() => setFailedSrc(src)}
    />
  );
}
