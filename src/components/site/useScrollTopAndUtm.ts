import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { captureUtm } from "@/lib/utm";

export function useScrollTopAndUtm() {
  const { pathname, search, hash } = useLocation();
  useEffect(() => { captureUtm(search); }, [search]);
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
}
