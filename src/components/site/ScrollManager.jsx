import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// Scrolls to the #section in the link, or to the top when the page changes.
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const lastPath = useRef(pathname);

  useEffect(() => {
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;

    if (hash) {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: samePage ? "auto" : "instant" });
    } else if (navigationType !== "POP") {
      window.scrollTo({ top: 0, behavior: samePage ? "auto" : "instant" });
    }
  }, [pathname, hash, key, navigationType]);

  return null;
}
