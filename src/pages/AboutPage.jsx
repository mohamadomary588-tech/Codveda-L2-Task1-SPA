import { SectionHeader } from "../components/ui/SectionHeader.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";

export default function AboutPage() {
  useDocumentTitle("About");
  return (
    <SectionHeader
      eyebrow="About"
      title="How Northline Studio works."
      description="Studio methodology and context-synced highlight land in Stage 3B."
      as="h1"
      size="display"
    />
  );
}
