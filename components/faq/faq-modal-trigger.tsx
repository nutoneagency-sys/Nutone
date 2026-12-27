"use client";

import type { ButtonProps } from "@/components/ui";
import { Button } from "@/components/ui";
import { useFaqModal } from "./faq-modal-context";

export type FaqModalTriggerProps = Omit<ButtonProps, "onClick">;

export function FaqModalTrigger({ children, ...rest }: FaqModalTriggerProps) {
  const { openProjectModal } = useFaqModal();

  return (
    <Button onClick={openProjectModal} {...rest}>
      {children}
    </Button>
  );
}
