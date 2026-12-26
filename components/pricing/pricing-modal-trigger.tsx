"use client";

import type { ButtonProps } from "@/components/ui";
import { Button } from "@/components/ui";
import { usePricingModal } from "./pricing-modal-context";

export type PricingModalTriggerProps = Omit<ButtonProps, "onClick">;

export function PricingModalTrigger({
  children,
  ...rest
}: PricingModalTriggerProps) {
  const { openProjectModal } = usePricingModal();

  return (
    <Button onClick={openProjectModal} {...rest}>
      {children}
    </Button>
  );
}
