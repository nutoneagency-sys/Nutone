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

interface FaqModalContextValue {
  openProjectModal: () => void;
}

const FaqModalContext = createContext<FaqModalContextValue | null>(null);

export function useFaqModal(): FaqModalContextValue {
  const ctx = useContext(FaqModalContext);
  if (!ctx) {
    throw new Error("useFaqModal must be used inside FaqModalProvider");
  }
  return ctx;
}

export interface FaqModalProviderProps {
  children: ReactNode;
}

export function FaqModalProvider({ children }: FaqModalProviderProps) {
  const [open, setOpen] = useState(false);

  const openProjectModal = useCallback(() => {
    setOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setOpen(false);
  }, []);

  const value = useMemo(() => ({ openProjectModal }), [openProjectModal]);

  return (
    <FaqModalContext.Provider value={value}>
      {children}
      <FinalCtaProjectModal open={open} onClose={handleClose} />
    </FaqModalContext.Provider>
  );
}
