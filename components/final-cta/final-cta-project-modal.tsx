"use client";

import { ArrowRight, Mail, MessageSquareText, User } from "lucide-react";
import { useCallback, useState, type FormEvent } from "react";
import {
  Alert,
  Badge,
  Button,
  DialogCard,
  Input,
  Modal,
  Select,
  type SelectOption,
} from "@/components/ui";
import { SERVICES } from "@/lib/services";

export interface FinalCtaProjectModalProps {
  open: boolean;
  onClose: () => void;
}

interface ProjectFormErrors {
  name?: string;
  email?: string;
  service?: string;
  idea?: string;
}

const SERVICE_OPTIONS: SelectOption[] = SERVICES.map((service) => ({
  label: service.title,
  value: service.id,
}));

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function FinalCtaProjectModal({
  open,
  onClose,
}: FinalCtaProjectModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [idea, setIdea] = useState("");
  const [errors, setErrors] = useState<ProjectFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleClose = useCallback(() => {
    setErrors({});
    setSubmitted(false);
    setName("");
    setEmail("");
    setService("");
    setIdea("");
    onClose();
  }, [onClose]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: ProjectFormErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedIdea = idea.trim();

    if (!trimmedName) {
      nextErrors.name = "Please enter your name.";
    }
    if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!service) {
      nextErrors.service = "Please select a service.";
    }
    if (trimmedIdea.length < 10) {
      nextErrors.idea = "Share at least a short sentence about your idea.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
  };

  const selectedServiceLabel =
    SERVICE_OPTIONS.find((option) => option.value === service)?.label ??
    "Selected service";

  return (
    <Modal open={open} onClose={handleClose} className="max-w-[460px]">
      {submitted ? (
        <DialogCard
          variant="success"
          ariaModal
          title="Project Brief Preview Ready"
          description="Next steps: discovery, scope proposal, agreement, and initial payment."
          primaryActionLabel="Done"
          onClose={handleClose}
          onPrimaryAction={handleClose}
          className="px-5 py-6 sm:px-6"
        >
          <div className="space-y-3 text-left">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-white/75 px-3.5 py-2.5">
              <span className="text-[12.5px] font-medium text-ink-secondary">
                {name.trim()}
              </span>
              <Badge variant="soft" size="sm">
                {selectedServiceLabel}
              </Badge>
            </div>
            <Alert variant="info">
              Live submission and WhatsApp Business are not connected yet. Once
              launched, replies target within 24 hours on business days and key
              approvals are documented in writing.
            </Alert>
          </div>
        </DialogCard>
      ) : (
        <DialogCard
          variant="welcome"
          ariaModal
          title="Start New Project"
          description="Begin discovery, scoping, and proposal for your idea."
          onClose={handleClose}
          className="px-5 py-6 sm:px-6"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5 text-left">
            <Input
              aria-label="Your name"
              placeholder="Your name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              error={errors.name}
              leftIcon={<User size={15} strokeWidth={1.75} aria-hidden="true" />}
              autoComplete="name"
            />

            <Input
              type="email"
              aria-label="Email address"
              placeholder="Email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              error={errors.email}
              leftIcon={<Mail size={15} strokeWidth={1.75} aria-hidden="true" />}
              autoComplete="email"
            />

            <Select
              aria-label="Service category"
              placeholder="Select a service"
              options={SERVICE_OPTIONS}
              value={service}
              onChange={(nextValue) => {
                setService(nextValue);
                if (errors.service) {
                  setErrors((prev) => ({ ...prev, service: undefined }));
                }
              }}
              error={errors.service}
            />

            <Input
              aria-label="Project vision and goals"
              placeholder="Brief overview of your goals and needs"
              value={idea}
              onChange={(e) => {
                setIdea(e.target.value);
                if (errors.idea) setErrors((prev) => ({ ...prev, idea: undefined }));
              }}
              error={errors.idea}
              leftIcon={
                <MessageSquareText
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              }
            />

            <Alert variant="info">
              Preview only &mdash; no data is sent yet. Official communication
              is via WhatsApp Business (target reply: 24h on business days; no
              instant reply after hours). Execution starts only after written
              agreement and initial payment (50% upfront / 50% before handover,
              or agreed milestones for projects over 1 month).
            </Alert>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              rightIcon={
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              }
              className="group"
            >
              Preview Project Brief
            </Button>
          </form>
        </DialogCard>
      )}
    </Modal>
  );
}
