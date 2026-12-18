import React from "react";
import { Link } from "react-router-dom";

/** Tekst met links in de vorm [label](/pad) of [label](https://...). Interne paden worden router-links. */
export function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const [, label, href] = m;
    const cls = "underline decoration-nx-orange decoration-2 underline-offset-4 transition-colors hover:text-nx-blue";
    parts.push(href.startsWith("/")
      ? <Link key={m.index} to={href} className={cls}>{label}</Link>
      : <a key={m.index} href={href} className={cls} rel="noopener" target="_blank">{label}</a>);
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
