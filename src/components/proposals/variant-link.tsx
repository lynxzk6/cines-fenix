"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

/** Keep real anchor URLs inside the selected design, including opening a new tab. */
export default function VariantLink({ href, ...props }: ComponentProps<typeof Link>) {
  const prefix = usePathname().match(/^\/propuestas\/(premium|inmersiva|minimalista)(?=\/|$)/)?.[0] ?? "";
  const destination = typeof href === "string" && /^\/(?:#|peliculas\/|acerca-del-prototipo|$)/.test(href) ? `${prefix}${href}` : href;
  return <Link href={destination} {...props} />;
}
