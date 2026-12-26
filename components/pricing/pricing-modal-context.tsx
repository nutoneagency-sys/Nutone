"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { FinalCtaProjectModal } from "@/components/final-cta/final-cta-project-modal";

interface PricingModalContextValue {
  openProjectModal: () => void;
}

const PricingModalContext = createContext<PricingModalContextValue | null>(
  null,
);

export function usePricingModal(): PricingModalContextValue {
  const ctx = useContext(PricingModalContext);
  if (!ctx) {
    throw new Error("usePricingModal must be used inside PricingModalProvider");
  }
  return ctx;
}

export interface PricingModalProviderProps {
  children: ReactNode;
}

export function PricingModalProvider({ children }: PricingModalProviderProps) {
  const [open, setOpen] = useState(false);

  const openProjectModal = useCallback(() => {
    setOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setOpen(false);
  }, []);

  const value = useMemo(
    () => ({ openProjectModal }),
    [openProjectModal],
  );

  return (
    <PricingModalContext.Provider value={value}>
      {children}
      <FinalCtaProjectModal open={open} onClose={handleClose} />
    </PricingModalContext.Provider>
  );
}
