import { LinkButton } from "../components/ui/Button.jsx";
import { SectionHeader } from "../components/ui/SectionHeader.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";

export default function NotFoundPage() {
  useDocumentTitle("Page Not Found");
  return (
    <section aria-labelledby="not-found-title">
      <SectionHeader
        id="not-found-title"
        eyebrow="404"
        title="Page not found."
        description="The route you requested does not exist in this application."
        as="h1"
        size="display"
      />
      <div style={{ marginBlockStart: "1.5rem" }}>
        <LinkButton to="/">Back to Home</LinkButton>
      </div>
    </section>
  );
}
