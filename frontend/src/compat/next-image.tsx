import type { ImgHTMLAttributes } from "react";

type ImageSource = string | { src: string };

type NextImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src: ImageSource;
  fill?: boolean;
  priority?: boolean;
  unoptimized?: boolean;
  quality?: number;
  placeholder?: "blur" | "empty";
};

export default function NextImage({
  src,
  fill = false,
  priority: _priority,
  unoptimized: _unoptimized,
  quality: _quality,
  placeholder: _placeholder,
  style,
  ...props
}: NextImageProps) {
  return (
    <img
      src={typeof src === "string" ? src : src.src}
      style={
        fill
          ? {
              ...style,
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: style?.objectFit ?? "cover",
            }
          : style
      }
      {...props}
    />
  );
}
