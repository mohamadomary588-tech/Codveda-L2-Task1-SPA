import { useRef } from "react";
import { Badge } from "../../components/ui/Badge.jsx";
import { Button, LinkButton } from "../../components/ui/Button.jsx";
import { SectionHeader } from "../../components/ui/SectionHeader.jsx";
import { SERVICES } from "../../data/studioData.js";
import { useInquiry } from "../../hooks/useInquiry.js";
import ServiceCard from "./ServiceCard.jsx";
import styles from "./ServiceSelector.module.css";

export default function ServiceSelector() {
  const {
    selectedServiceId,
    selectedService,
    selectService,
    clearSelectedService,
  } = useInquiry();
  const statusMessageRef = useRef(null);

  function handleToggle(serviceId) {
    if (selectedServiceId === serviceId) {
      clearSelectedService();
      return;
    }

    selectService(serviceId);
  }

  function handleClear() {
    clearSelectedService();
    statusMessageRef.current?.focus();
  }

  return (
    <section
      id="services"
      className={styles.section}
      aria-labelledby="services-heading"
    >
      <SectionHeader
        id="services-heading"
        eyebrow="01 / Capabilities"
        title="Select a focus to carry into your brief."
        description="Choosing a practice updates the navigation badge, reflects on About, and pre-selects the topic on Contact with zero reloads."
      />

      <div className={styles.statusBar}>
        <div
          ref={statusMessageRef}
          className={styles.statusMessage}
          tabIndex={-1}
          role="status"
          aria-live="polite"
        >
          {selectedService ? (
            <>
              <Badge tone="accent" dot>
                Selected
              </Badge>
              <span className={styles.statusTitle}>
                {selectedService.title}
              </span>
            </>
          ) : (
            <p className={styles.statusEmpty}>
              No practice selected yet. Pick one below to pre-fill your Contact
              inquiry, or go straight to Contact for a general message.
            </p>
          )}
        </div>

        {selectedService && (
          <div className={styles.statusActions}>
            <Button variant="ghost" size="sm" onClick={handleClear}>
              Clear
            </Button>
            <LinkButton to="/contact" size="sm">
              <span>Continue to Contact</span>
              <span aria-hidden="true">→</span>
            </LinkButton>
          </div>
        )}
      </div>

      <div className={styles.grid}>
        {SERVICES.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            isSelected={selectedServiceId === service.id}
            onToggle={handleToggle}
            onDiscuss={selectService}
          />
        ))}
      </div>
    </section>
  );
}
