"use client";

import { useEffect } from "react";

// Keeps <html lang> in step with the route, so screen readers and search
// engines get the right language for each locale.
export default function HtmlLang({ lang }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return null;
}
