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

interface ServicesModalContextValue {
  openProjectModal: () => void;
}

const ServicesModalContext = createContext<ServicesModalContextValue | null>(
  null,
);

export function useServicesModal(): ServicesModalContextValue {
  const ctx = useContext(ServicesModalContext);
  if (!ctx) {
    throw new Error(
      "useServicesModal must be used inside ServicesModalProvider",
    );
  }
  return ctx;
}

export interface ServicesModalProviderProps {
  children: ReactNode;
}

export function ServicesModalProvider({
  children,
}: ServicesModalProviderProps) {
  const [open, setOpen] = useState(false);

  const openProjectModal = useCallback(() => {
    setOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setOpen(false);
  }, []);

  const value = useMemo(() => ({ openProjectModal }), [openProjectModal]);

  return (
    <ServicesModalContext.Provider value={value}>
      {children}
      <FinalCtaProjectModal open={open} onClose={handleClose} />
    </ServicesModalContext.Provider>
  );
}
