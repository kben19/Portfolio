// next/link stand-in for the design-system bundle.
export default function Link({ href, prefetch, replace, scroll, shallow, ...rest }) {
  return <a href={typeof href === "string" ? href : href.pathname} {...rest} />;
}
