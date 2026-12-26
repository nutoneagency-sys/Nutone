"use client";

import { Alert, DialogCard, Modal } from "@/components/ui";

export interface HeroIntroModalProps {
  open: boolean;
  onClose: () => void;
}

export function HeroIntroModal({ open, onClose }: HeroIntroModalProps) {
  return (
    <Modal open={open} onClose={onClose} className="max-w-[460px]">
      <DialogCard
        variant="custom"
        ariaModal
        title="NUTONE Overview"
        description="A hybrid digital agency & creative studio — A New Frequency. A New Perspective."
        primaryActionLabel="Close"
        onClose={onClose}
        onPrimaryAction={onClose}
      >
        <div className="space-y-3 text-left">
          <div className="relative aspect-video w-full overflow-hidden rounded-[var(--radius-md)] border border-white/90 bg-white shadow-[var(--shadow-subtle)]">
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              poster="/media/hero-wave-poster.webp"
              onLoadedData={(e) => {
                e.currentTarget.muted = true;
                e.currentTarget.play().catch(() => {});
              }}
              className="h-full w-full object-cover"
            >
              <source src="/media/hero-wave.webm" type="video/webm" />
              <source src="/media/hero-wave.mp4" type="video/mp4" />
            </video>
          </div>
          <Alert variant="info">
            The full NUTONE introduction film is pending release. Explore our
            services, selected work, and process below.
          </Alert>
        </div>
      </DialogCard>
    </Modal>
  );
}
