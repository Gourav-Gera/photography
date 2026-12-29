import { useEffect } from "react";
import { headTags } from "@/data/seo";

// Keeps the title, meta tags and structured data in step with the current page.
export function useSeo(seo) {
  useEffect(() => {
    document.title = seo.title;
    document.head.querySelectorAll("[data-seo]").forEach((el) => el.remove());

    const template = document.createElement("template");
    template.innerHTML = headTags(seo);
    document.head.append(...template.content.querySelectorAll("[data-seo]"));
  }, [seo]);
}
