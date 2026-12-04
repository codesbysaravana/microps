/** Stand-in for next/image: a plain img. `fill` positions it over its parent. */
type Props = Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src: string | { src: string };
  fill?: boolean;
  unoptimized?: boolean;
  preload?: boolean;
  priority?: boolean;
  placeholder?: string;
};
export default function Image({ src, fill, unoptimized: _u, preload, priority, placeholder: _p, className, style, alt = "", ...rest }: Props) {
  const url = typeof src === "string" ? src : src.src;
  const fillStyle: React.CSSProperties = fill ? { position: "absolute", inset: 0, width: "100%", height: "100%" } : {};
  return <img src={url} alt={alt} className={className} style={{ ...fillStyle, ...style }} loading={preload || priority ? "eager" : "lazy"} decoding="async" {...rest} />;
}
