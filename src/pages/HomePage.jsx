import { SectionHeader } from "../components/ui/SectionHeader.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";

export default function HomePage() {
  useDocumentTitle("Home");
  return (
    <SectionHeader
      eyebrow="Home"
      title="Digital product engineering, built simply."
      description="Stage 2B shell active. Interactive service cards land in Stage 3A."
      as="h1"
      size="display"
    />
  );
}
