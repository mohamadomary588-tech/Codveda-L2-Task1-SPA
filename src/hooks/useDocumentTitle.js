import { useEffect } from "react";

const BRAND_SUFFIX = "Northline Studio";

export function useDocumentTitle(pageTitle) {
  useEffect(() => {
    const trimmed = typeof pageTitle === "string" ? pageTitle.trim() : "";
    document.title = trimmed
      ? `${trimmed} | ${BRAND_SUFFIX}`
      : `${BRAND_SUFFIX} | React SPA`;
  }, [pageTitle]);
}
