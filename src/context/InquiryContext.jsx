import { useCallback, useMemo, useState } from "react";
import {
  SERVICE_ID_SET,
  STORAGE_KEYS,
  getServiceById,
} from "../data/studioData.js";
import { InquiryContext } from "../hooks/useInquiry.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";

const INITIAL_DRAFT = Object.freeze({
  name: "",
  email: "",
  company: "",
  timeline: "quarter",
  message: "",
});

function isValidServiceSelection(value) {
  return value === null || SERVICE_ID_SET.has(value);
}

function createReferenceId() {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return `NL-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  }

  return `NL-${Date.now().toString(36).toUpperCase()}`;
}

export function InquiryProvider({ children }) {
  const [selectedServiceId, setStoredServiceId, removeStoredServiceId] =
    useLocalStorage(STORAGE_KEYS.SELECTED_SERVICE, null, {
      validate: isValidServiceSelection,
    });

  // Draft and submission receipt remain strictly in memory (no PII persisted).
  const [draft, setDraft] = useState(INITIAL_DRAFT);
  const [lastSubmission, setLastSubmission] = useState(null);

  const selectedService = useMemo(
    () => getServiceById(selectedServiceId),
    [selectedServiceId],
  );

  const selectService = useCallback(
    (serviceId) => {
      if (serviceId === null) {
        removeStoredServiceId();
        return;
      }

      if (typeof serviceId === "string" && SERVICE_ID_SET.has(serviceId)) {
        setStoredServiceId(serviceId);
      }
    },
    [removeStoredServiceId, setStoredServiceId],
  );

  const clearSelectedService = useCallback(() => {
    removeStoredServiceId();
  }, [removeStoredServiceId]);

  const updateDraft = useCallback((field, value) => {
    if (!Object.hasOwn(INITIAL_DRAFT, field) || typeof value !== "string") {
      return;
    }

    setDraft((prev) => {
      if (prev[field] === value) {
        return prev;
      }

      return { ...prev, [field]: value };
    });
  }, []);

  const resetDraft = useCallback(() => {
    setDraft(INITIAL_DRAFT);
  }, []);

  const recordSubmission = useCallback((serviceLabel) => {
    const safeLabel =
      typeof serviceLabel === "string" && serviceLabel.trim()
        ? serviceLabel.trim()
        : "General inquiry";

    const receipt = {
      referenceId: createReferenceId(),
      serviceLabel: safeLabel,
      submittedAt: new Date().toISOString(),
    };

    setLastSubmission(receipt);
    setDraft(INITIAL_DRAFT);
    return receipt;
  }, []);

  const clearLastSubmission = useCallback(() => {
    setLastSubmission(null);
  }, []);

  const value = useMemo(
    () => ({
      selectedServiceId,
      selectedService,
      selectService,
      clearSelectedService,
      draft,
      updateDraft,
      resetDraft,
      lastSubmission,
      recordSubmission,
      clearLastSubmission,
    }),
    [
      selectedServiceId,
      selectedService,
      selectService,
      clearSelectedService,
      draft,
      updateDraft,
      resetDraft,
      lastSubmission,
      recordSubmission,
      clearLastSubmission,
    ],
  );

  return (
    <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>
  );
}
