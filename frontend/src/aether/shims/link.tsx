import { forwardRef } from "react";
import { Link as RouterLink } from "react-router-dom";

type Props = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string; prefetch?: boolean; scroll?: boolean };

/** Stand-in for next/link: router links for pages, plain anchors for hashes and outside links. */
const Link = forwardRef<HTMLAnchorElement, Props>(function Link({ href, prefetch: _p, scroll: _s, ...rest }, ref) {
  if (/^(https?:|mailto:|tel:)/.test(href) || href.startsWith("#")) return <a ref={ref} href={href} {...rest} />;
  const hashAt = href.indexOf("#");
  if (hashAt > 0) {
    // "/#story": same page anchors keep native behaviour.
    return <a ref={ref} href={href} {...rest} />;
  }
  return <RouterLink ref={ref} to={href} {...rest} />;
});
export default Link;
