import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
}

const SITE_NAME = "Golden Reef Mining";

export default function SEO({ title, description }: SEOProps) {
  useEffect(() => {
    document.title = `${title} | ${SITE_NAME}`;

    const meta = document.querySelector('meta[name="description"]');
    const previous = meta?.getAttribute("content") ?? "";
    meta?.setAttribute("content", description);

    return () => {
      meta?.setAttribute("content", previous);
    };
  }, [title, description]);

  return null;
}
