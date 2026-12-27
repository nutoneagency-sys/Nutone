"use client";

import type { ButtonProps } from "@/components/ui";
import { Button } from "@/components/ui";
import { useServicesModal } from "./services-modal-context";

export type ServicesModalTriggerProps = Omit<ButtonProps, "onClick">;

export function ServicesModalTrigger({
  children,
  ...rest
}: ServicesModalTriggerProps) {
  const { openProjectModal } = useServicesModal();

  return (
    <Button onClick={openProjectModal} {...rest}>
      {children}
    </Button>
  );
}
