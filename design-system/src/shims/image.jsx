// next/image stand-in for the design-system bundle: same props, plain <img>.
// Paths under public/ resolve to the images build.mjs embeds (window.KB_IMAGES).
export default function Image({ src, alt = "", fill, priority, placeholder, sizes, quality, style, ...rest }) {
  const path = typeof src === "string" ? src : src.src;
  const url = (window.KB_IMAGES || {})[path] || path;
  const box = fill ? { position: "absolute", height: "100%", width: "100%", inset: 0 } : null;
  return <img src={url} alt={alt} decoding="async" style={{ color: "transparent", ...box, ...style }} {...rest} />;
}
