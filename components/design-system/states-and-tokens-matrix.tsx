"use client";

import { ArrowRight, Mail } from "lucide-react";
import { useState } from "react";
import {
  Button,
  Checkbox,
  DataTable,
  GlassPanel,
  IconButton,
  Input,
  PanelHeader,
  PasswordInput,
  Radio,
  RangeSlider,
  Select,
  Toggle,
} from "@/components/ui";
import {
  GLOW_TOKENS,
  RADIUS_TOKENS,
  SEMANTIC_COLORS,
} from "@/lib/tokens";

const BUTTON_VARIANTS = [
  { label: "Primary", variant: "primary" as const },
  { label: "Secondary", variant: "secondary" as const },
  { label: "Outline", variant: "outline" as const },
  { label: "Auth Primary", variant: "auth-primary" as const },
  { label: "Auth Secondary", variant: "auth-secondary" as const },
];

export function StatesAndTokensMatrix() {
  const [sliderVal, setSliderVal] = useState(65);

  return (
    <div className="flex flex-col gap-5">
      {/* Token Row: Radii & Glows & Semantic */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
        {/* Radii */}
        <GlassPanel>
          <PanelHeader
            title="Radius Tokens"
            subtitle="Standardized corner geometry across cards, inputs, modals, and pills"
          />
          <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-7">
            {RADIUS_TOKENS.map((r) => (
              <div key={r.variable} className="flex flex-col items-center gap-2">
                <div
                  className="h-14 w-full max-w-[68px] border border-signal-blue/35 bg-gradient-to-br from-signal-blue-50 to-signal-blue-100/80 shadow-[var(--shadow-subtle)]"
                  style={{ borderRadius: r.value }}
                />
                <div className="text-center">
                  <p className="text-[11.5px] font-semibold text-navy">{r.name}</p>
                  <p className="text-[10.5px] text-ink-secondary tabular-nums">
                    {r.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-[var(--color-border-subtle)] pt-5">
            <h3 className="text-[13.5px] font-semibold text-navy">
              Semantic &amp; Status Tokens
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {SEMANTIC_COLORS.map((color) => (
                <div
                  key={color.variable}
                  className="flex flex-col items-center rounded-[var(--radius-md)] border border-white/90 bg-white/65 p-2.5 text-center shadow-[0_2px_8px_-3px_rgba(18,42,108,0.08)]"
                >
                  <span
                    className="h-9 w-9 rounded-full shadow-[0_4px_10px_-3px_rgba(11,15,26,0.22)]"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className="mt-2 text-[11px] font-semibold text-navy">
                    {color.name}
                  </span>
                  <span className="text-[10px] text-ink-secondary tabular-nums">
                    {color.hex}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </GlassPanel>

        {/* Glows */}
        <GlassPanel>
          <PanelHeader
            title="Glow & Elevation Tokens"
            subtitle="Reusable Signal Blue glows, focus rings, and ambient halos"
          />
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {GLOW_TOKENS.map((glow) => (
              <div
                key={glow.variable}
                className="flex items-center gap-3.5 rounded-[var(--radius-lg)] border border-white/90 bg-white/65 p-3"
              >
                <span
                  aria-hidden="true"
                  className="h-10 w-10 shrink-0 rounded-full"
                  style={{
                    backgroundColor:
                      glow.variable === "--glow-success-dot"
                        ? "#16A34A"
                        : glow.variable === "--glow-navy-sm"
                        ? "#0B0F1A"
                        : "#4169E1",
                    boxShadow: `var(${glow.variable})`,
                  }}
                />
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold text-navy truncate">
                    {glow.name}
                  </p>
                  <p className="text-[10.5px] text-signal-blue-700 font-medium truncate">
                    {glow.variable}
                  </p>
                  <p className="mt-0.5 text-[10.5px] text-ink-secondary line-clamp-1">
                    {glow.usage}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>

      {/* Button States Matrix */}
      <GlassPanel>
        <PanelHeader
          title="Button States Matrix"
          subtitle="Default, Hover, Active, Focus-Visible, Loading, and Disabled states for every variant"
        />
        <div className="mt-5 overflow-x-auto nt-scrollbar">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--color-border-subtle)] text-[11.5px] font-semibold text-ink-secondary">
                <th className="py-2.5 pr-4">Variant</th>
                <th className="py-2.5 px-2">Default</th>
                <th className="py-2.5 px-2">Hover</th>
                <th className="py-2.5 px-2">Active</th>
                <th className="py-2.5 px-2">Focus</th>
                <th className="py-2.5 px-2">Loading</th>
                <th className="py-2.5 pl-2">Disabled</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border-subtle)]">
              {BUTTON_VARIANTS.map(({ label, variant }) => (
                <tr key={variant}>
                  <td className="py-3.5 pr-4 text-[12.5px] font-semibold text-navy whitespace-nowrap">
                    {label}
                  </td>
                  <td className="py-3.5 px-2">
                    <Button variant={variant} size="sm" rightIcon={<ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />}>
                      Action
                    </Button>
                  </td>
                  <td className="py-3.5 px-2">
                    <Button
                      variant={variant}
                      size="sm"
                      visualState="hover"
                      rightIcon={<ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />}
                    >
                      Action
                    </Button>
                  </td>
                  <td className="py-3.5 px-2">
                    <Button
                      variant={variant}
                      size="sm"
                      visualState="active"
                      rightIcon={<ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />}
                    >
                      Action
                    </Button>
                  </td>
                  <td className="py-3.5 px-2">
                    <Button
                      variant={variant}
                      size="sm"
                      visualState="focus"
                      rightIcon={<ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />}
                    >
                      Action
                    </Button>
                  </td>
                  <td className="py-3.5 px-2">
                    <Button variant={variant} size="sm" loading>
                      Saving
                    </Button>
                  </td>
                  <td className="py-3.5 pl-2">
                    <Button
                      variant={variant}
                      size="sm"
                      disabled
                      rightIcon={<ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />}
                    >
                      Action
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[var(--color-border-subtle)] pt-4">
          <span className="text-[12px] font-semibold text-navy">Icon Button States:</span>
          <IconButton variant="primary" aria-label="Default icon button">
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </IconButton>
          <IconButton variant="primary" loading aria-label="Loading icon button">
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </IconButton>
          <IconButton variant="primary" disabled aria-label="Disabled icon button">
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </IconButton>
          <IconButton variant="tinted" aria-label="Tinted icon button">
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </IconButton>
          <IconButton variant="surface" disabled aria-label="Disabled surface icon button">
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </IconButton>
        </div>
      </GlassPanel>

      {/* Form & Control States */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
        <GlassPanel className="flex flex-col gap-4">
          <PanelHeader
            title="Input & Select States"
            subtitle="Default, Focus, Error, Disabled, and Password visibility"
          />
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <p className="mb-1.5 text-[11px] font-semibold text-ink-secondary">
                Default
              </p>
              <Input
                placeholder="Email address..."
                leftIcon={<Mail size={15} strokeWidth={1.75} aria-hidden="true" />}
                size="sm"
              />
            </div>
            <div>
              <p className="mb-1.5 text-[11px] font-semibold text-ink-secondary">
                Focus Ring
              </p>
              <Input
                defaultValue="hello@nutone.example"
                leftIcon={<Mail size={15} strokeWidth={1.75} aria-hidden="true" />}
                visualState="focus"
                size="sm"
              />
            </div>
            <div>
              <p className="mb-1.5 text-[11px] font-semibold text-ink-secondary">
                Error
              </p>
              <Input
                defaultValue="not-an-email"
                leftIcon={<Mail size={15} strokeWidth={1.75} aria-hidden="true" />}
                error="Please enter a valid email address."
                size="sm"
              />
            </div>
            <div>
              <p className="mb-1.5 text-[11px] font-semibold text-ink-secondary">
                Disabled
              </p>
              <Input
                defaultValue="Disabled value"
                leftIcon={<Mail size={15} strokeWidth={1.75} aria-hidden="true" />}
                disabled
                size="sm"
              />
            </div>
            <div>
              <p className="mb-1.5 text-[11px] font-semibold text-ink-secondary">
                Password (Toggleable)
              </p>
              <PasswordInput defaultValue="frequency2026" size="sm" />
            </div>
            <div>
              <p className="mb-1.5 text-[11px] font-semibold text-ink-secondary">
                Select (Error / Disabled)
              </p>
              <div className="flex flex-col gap-2">
                <Select
                  options={[{ label: "Web App", value: "web" }]}
                  error="Please choose a project type."
                />
                <Select
                  options={[{ label: "Unavailable", value: "none" }]}
                  disabled
                  placeholder="Disabled select"
                />
              </div>
            </div>
          </div>
        </GlassPanel>

        <GlassPanel className="flex flex-col gap-5">
          <PanelHeader
            title="Selection & Empty States"
            subtitle="Checkbox, Radio, Toggle, Slider, and Empty Table states"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2.5">
              <p className="text-[11px] font-semibold text-ink-secondary">
                Checkboxes
              </p>
              <Checkbox checked={false} label="Unchecked" />
              <Checkbox checked label="Checked" />
              <Checkbox checked={false} indeterminate label="Indeterminate" />
              <Checkbox checked={false} error label="Error required" />
              <Checkbox checked disabled label="Disabled checked" />
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-[11px] font-semibold text-ink-secondary">
                Radios &amp; Toggles
              </p>
              <div className="flex flex-wrap gap-3">
                <Radio checked={false} label="Off" />
                <Radio checked label="Selected" />
                <Radio checked disabled label="Disabled" />
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Toggle checked={false} label="Off toggle" />
                <Toggle checked label="On toggle" />
                <Toggle checked disabled label="Disabled toggle" />
              </div>
              <div className="pt-1">
                <p className="mb-2 text-[11px] font-semibold text-ink-secondary">
                  Slider (Active &amp; Disabled)
                </p>
                <div className="flex flex-col gap-3">
                  <RangeSlider
                    value={sliderVal}
                    onChange={setSliderVal}
                    showBounds={false}
                    label="State matrix active slider"
                  />
                  <RangeSlider
                    value={40}
                    disabled
                    showBounds={false}
                    label="State matrix disabled slider"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-[var(--color-border-subtle)] pt-4">
            <p className="mb-2 text-[11px] font-semibold text-ink-secondary">
              Table Empty State
            </p>
            <DataTable rows={[]} emptyMessage="No matching projects found." />
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
