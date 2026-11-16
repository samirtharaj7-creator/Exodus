"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

export function RouteStyling() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const path = pathname.replace(/\/$/, "") || "/";
    const chapterMatch = path.match(/^\/(?:exodus)\/(\d+)$/);

    const resetReaderViewport = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      html.scrollTop = 0;
      body.scrollTop = 0;
    };

    html.classList.add("dark");
    html.style.colorScheme = "dark";
    body.classList.add("mbe-shell-managed");
    body.removeAttribute("data-exodus-chapter");

    if (path === "/") body.dataset.exodusRoute = "home";
    else if (path === "/background") body.dataset.exodusRoute = "introduction";
    else if (chapterMatch) {
      body.dataset.exodusRoute = "commentary";
      body.dataset.exodusChapter = chapterMatch[1];
      resetReaderViewport();
    } else body.removeAttribute("data-exodus-route");
  }, [pathname]);

  return null;
}
