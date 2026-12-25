"use client";

import { CircleCheck } from "lucide-react";
import { Alert, Badge, DialogCard, GlassPanel, Modal } from "@/components/ui";
import type { WhyUsItem } from "@/lib/why-us";
import { WhyUsIcon } from "./why-us-icon";

export interface WhyUsDetailModalProps {
  item: WhyUsItem | null;
  onClose: () => void;
}

export function WhyUsDetailModal({ item, onClose }: WhyUsDetailModalProps) {
  return (
    <Modal open={item !== null} onClose={onClose} className="max-w-[440px]">
      {item && (
        <DialogCard
          variant="custom"
          ariaModal
          title={`${item.index}. ${item.title}`}
          description={item.modalDescription}
          primaryActionLabel="Close"
          onClose={onClose}
          onPrimaryAction={onClose}
          icon={
            <GlassPanel
              as="div"
              elevation="soft"
              padding="none"
              className="flex h-14 w-14 items-center justify-center !rounded-full !border-white/95 !bg-[linear-gradient(145deg,rgba(244,248,255,0.92)_0%,rgba(220,231,253,0.72)_100%)] text-signal-blue shadow-[0_8px_20px_-8px_rgba(65,105,225,0.22)]"
            >
              <WhyUsIcon name={item.icon} size={26} strokeWidth={1.85} />
            </GlassPanel>
          }
        >
          <div className="space-y-4 text-left">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                In Practice
              </span>
              <Badge variant="soft" size="sm">
                Value {item.index}
              </Badge>
            </div>

            <ul className="space-y-2.5">
              {item.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-[13.5px] font-medium leading-[1.45] text-navy/90"
                >
                  <CircleCheck
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-signal-blue"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <Alert variant="info">{item.note}</Alert>
          </div>
        </DialogCard>
      )}
    </Modal>
  );
}
