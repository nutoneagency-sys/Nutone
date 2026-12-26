"use client";

import { ArrowRight } from "lucide-react";
import { CookiesSettingsControls } from "@/components/analytics/cookies-settings-controls";
import { Alert, Badge, Button, DialogCard, Modal } from "@/components/ui";
import type { FooterInfoItem } from "@/lib/footer";

export interface FooterInfoModalProps {
  item: FooterInfoItem | null;
  onClose: () => void;
  onStartProject: () => void;
}

export function FooterInfoModal({
  item,
  onClose,
  onStartProject,
}: FooterInfoModalProps) {
  return (
    <Modal open={item !== null} onClose={onClose} className="max-w-[430px]">
      {item && (
        <DialogCard
          variant="welcome"
          ariaModal
          title={item.title}
          description={item.description}
          onClose={onClose}
          className="px-5 py-6 sm:px-6"
        >
          {item.id === "cookies-settings" ? (
            <CookiesSettingsControls onClose={onClose} />
          ) : (
            <div className="space-y-4 text-left">
              <div className="flex justify-center">
                <Badge variant="soft" size="sm">
                  {item.badge}
                </Badge>
              </div>

              <Alert variant="info">{item.alertMessage}</Alert>

              <div className="flex flex-col gap-2.5 sm:flex-row-reverse sm:justify-center">
                {item.suggestProjectAction && (
                  <Button
                    variant="primary"
                    size="md"
                    rightIcon={
                      <ArrowRight
                        size={15}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    }
                    onClick={onStartProject}
                    className="w-full sm:w-auto"
                  >
                    Start a Project
                  </Button>
                )}

                <Button
                  variant="outline"
                  size="md"
                  onClick={onClose}
                  className="w-full sm:w-auto"
                >
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogCard>
      )}
    </Modal>
  );
}
