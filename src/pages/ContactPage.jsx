import { SectionHeader } from "../components/ui/SectionHeader.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";

export default function ContactPage() {
  useDocumentTitle("Contact");
  return (
    <SectionHeader
      eyebrow="Contact"
      title="Start a project conversation."
      description="Pre-filled validated inquiry form lands in Stage 3C."
      as="h1"
      size="display"
    />
  );
}
