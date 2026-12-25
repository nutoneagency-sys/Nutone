"use client";

import {
  ArrowRight,
  CircleCheck,
  CloudUpload,
  CodeXml,
  LayoutGrid,
  TrendingUp,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import {
  Button,
  GlassPanel,
  IconButton,
  LinePatternGraphic,
  NutoneLogo,
  PanelHeader,
  SearchInput,
  Toggle,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import {
  CORE_COLORS,
  GRADIENT_TOKENS,
  KEY_VISUAL_ELEMENTS,
  SPACING_BLOCKS,
  SPACING_SCALE,
  TYPE_SCALE,
} from "@/lib/tokens";

export function TokensBoard() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [searchValue, setSearchValue] = useState("");
  const [toggleOn, setToggleOn] = useState(true);

  const handleCopy = (hex: string) => {
    setCopiedHex(hex);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    window.setTimeout(() => {
      setCopiedHex((cur) => (cur === hex ? null : cur));
    }, 1200);
  };

  return (
    <div className="relative overflow-hidden rounded-[var(--radius-2xl)] border border-white/80 bg-[#F3F6FC] shadow-[var(--shadow-modal)]">
      {/* Top-right decorative wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-8 h-[220px] w-[62%] max-w-[760px] opacity-90 sm:h-[260px]"
      >
          <Image
            src="/design-system/wave-header-light.jpg"
            alt=""
            fill
            preload
            sizes="(max-width: 768px) 100vw, 760px"
            className="object-cover object-right-top mix-blend-multiply"
          />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F3F6FC] via-[#F3F6FC]/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F3F6FC] via-transparent to-transparent" />
      </div>

      {/* Bottom-right decorative wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-8 h-[200px] w-[50%] max-w-[560px] opacity-85"
      >
        <Image
          src="/design-system/wave-header-light.jpg"
          alt=""
          fill
          sizes="560px"
          className="object-cover object-right-bottom rotate-180 -scale-x-100 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F3F6FC] via-[#F3F6FC]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F3F6FC] via-transparent to-transparent" />
      </div>

      <div className="relative z-10 p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <header className="flex flex-col gap-5 pb-6 sm:flex-row sm:items-center sm:justify-between sm:pb-7">
          <NutoneLogo size="lg" showTagline showDivider preload />
          <div className="sm:text-right">
            <h2 className="font-display text-[28px] font-semibold tracking-[-0.025em] leading-[1.1] text-navy sm:text-[34px]">
              Design Tokens
            </h2>
            <p className="mt-1 text-[13.5px] text-ink-secondary">
              Our design system at a glance
            </p>
          </div>
        </header>

        {/* Top Row: 1. Color System | 2. Typography | 3. Spacing */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.06fr_1.62fr_0.96fr] lg:gap-5">
          {/* 1. Color System */}
          <GlassPanel className="flex flex-col justify-between gap-5">
            <div>
              <PanelHeader
                title="1. Color System"
                subtitle="A refined palette of cool tones"
              />

              <div className="mt-5 grid grid-cols-5 gap-1.5 sm:gap-2.5">
                {CORE_COLORS.map((color) => {
                  const isCopied = copiedHex === color.hex;
                  return (
                    <button
                      key={color.hex}
                      type="button"
                      onClick={() => handleCopy(color.hex)}
                      title={`Copy ${color.hex} (${color.variable})`}
                      className="nt-focus-ring group flex flex-col items-center rounded-[var(--radius-md)] p-0.5 text-center transition-transform duration-[var(--duration-fast)] hover:-translate-y-0.5 cursor-pointer sm:p-1"
                    >
                      <span
                        className={cn(
                          "h-10 w-10 rounded-full transition-shadow duration-[var(--duration-fast)] sm:h-12 sm:w-12",
                          color.bordered
                            ? "border border-[var(--color-border-subtle)] shadow-[inset_0_1px_2px_rgba(11,15,26,0.03),0_4px_10px_-4px_rgba(18,42,108,0.12)]"
                            : "shadow-[0_6px_14px_-6px_rgba(11,15,26,0.35)]",
                          color.hex === "#4169E1" &&
                            "group-hover:shadow-[var(--glow-signal-sm)]"
                        )}
                        style={{ backgroundColor: color.hex }}
                      />
                      <span className="mt-2 text-[10px] font-semibold leading-tight text-navy sm:text-[11px]">
                        {color.name}
                      </span>
                      <span className="mt-0.5 text-[9px] font-medium text-ink-secondary tabular-nums sm:text-[10px]">
                        {isCopied ? "Copied" : color.hex}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6">
                <h3 className="text-[13.5px] font-semibold text-navy">
                  Gradients
                </h3>
                <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                  {GRADIENT_TOKENS.map((grad) => (
                    <div
                      key={grad.variable}
                      title={`${grad.name} (${grad.variable})`}
                      className="relative aspect-[1.52/1] overflow-hidden rounded-[var(--radius-md)] border border-white/80 shadow-[var(--shadow-subtle)]"
                    >
                      <Image
                        src={grad.image}
                        alt={grad.name}
                        fill
                        sizes="(max-width: 768px) 30vw, 130px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-[13.5px] font-semibold text-navy">Usage</h3>
              <div className="mt-2.5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
                <div
                  aria-label="Color restraint usage bar from Navy through Signal Blue to White"
                  className="nt-bg-usage-bar h-7 flex-1 rounded-[var(--radius-sm)] border border-white/90 shadow-[inset_0_1px_2px_rgba(11,15,26,0.06),0_2px_8px_-3px_rgba(18,42,108,0.12)]"
                />
                <p className="shrink-0 text-[11.5px] leading-[1.35] text-ink-secondary sm:max-w-[122px]">
                  Subtle blue accents with restraint.
                </p>
              </div>
            </div>
          </GlassPanel>

          {/* 2. Typography */}
          <GlassPanel className="grid grid-cols-1 gap-6 md:grid-cols-[1.12fr_1fr] md:gap-5">
            <div className="flex flex-col justify-between">
              <div>
                <PanelHeader
                  title="2. Typography"
                  subtitle="Modern. Clean. & Technological."
                />

                <div className="mt-5">
                  <p className="font-display text-[32px] font-semibold leading-none tracking-[-0.025em] text-navy">
                    Sora
                  </p>
                  <p className="mt-1.5 text-[12px] font-medium text-ink-secondary">
                    Primary Display Typeface
                  </p>

                  <p className="mt-4 font-display text-[26px] font-semibold uppercase leading-[1.08] tracking-[-0.02em] text-navy sm:text-[31px]">
                    The New Tone
                    <br />
                    In Technology.
                  </p>

                  <p className="mt-3 text-[12px] font-medium text-navy/85 tabular-nums">
                    Weights: <span className="text-ink-secondary">400 · 500 · 600 · 700</span>
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-[var(--color-border-subtle)] pt-5">
                <p className="font-sans text-[22px] font-semibold leading-tight tracking-[-0.02em] text-navy">
                  Plus Jakarta Sans
                </p>
                <p className="mt-1 text-[12px] font-medium text-ink-secondary">
                  Primary Text &amp; Interface Typeface
                </p>

                <p className="mt-3.5 text-[18px] font-semibold tracking-[-0.015em] text-navy">
                  A different frequency.
                </p>
                <p className="mt-1 text-[12px] leading-[1.5] text-ink-secondary">
                  Modern digital experiences, shaped through design and technology.
                </p>

                <p className="mt-3 text-[12px] font-medium text-navy/85 tabular-nums">
                  Weights: <span className="text-ink-secondary">400 · 500 · 600 · 700</span>
                </p>
              </div>
            </div>

            {/* Type Scale table */}
            <div className="border-t border-[var(--color-border-subtle)] pt-5 md:border-l md:border-t-0 md:pl-5 md:pt-0">
              <h3 className="text-[13.5px] font-semibold text-navy">
                Type Scale (Desktop)
              </h3>
              <ul className="mt-3 divide-y divide-[var(--color-border-subtle)]">
                {TYPE_SCALE.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-baseline justify-between gap-2 py-[6px]"
                  >
                    <span
                      className={cn(
                        "text-navy truncate",
                        item.family === "display" ? "font-display" : "font-sans",
                        item.label === "Display"
                          ? "text-[21px] font-semibold tracking-[-0.02em]"
                          : item.label === "H1"
                          ? "text-[16px] font-semibold"
                          : item.label === "H2"
                          ? "text-[15px] font-semibold"
                          : "text-[13px] font-medium"
                      )}
                    >
                      {item.label}
                    </span>
                    <span className="shrink-0 text-[12.5px] font-medium text-ink-secondary tabular-nums">
                      {item.size} / {item.lineHeight}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </GlassPanel>

          {/* 3. Spacing */}
          <GlassPanel className="flex flex-col justify-between gap-5">
            <div>
              <PanelHeader
                title="3. Spacing"
                subtitle="Consistent and balanced rhythm"
              />

              {/* Visual squares */}
              <div className="mt-6 flex items-end justify-between gap-1.5">
                {SPACING_BLOCKS.map((item) => {
                  const boxSize = Math.max(10, Math.round(item.px * 1.15 + 4));
                  return (
                    <div
                      key={item.label}
                      className="flex flex-col items-center gap-2"
                    >
                      <span
                        className="block rounded-[6px] bg-gradient-to-br from-[#B6CCF9] to-[#87ABF5] shadow-[0_4px_10px_-4px_rgba(65,105,225,0.4)]"
                        style={{
                          width: `${Math.min(boxSize, 42)}px`,
                          height: `${Math.min(boxSize, 42)}px`,
                        }}
                      />
                      <span className="text-[11px] font-medium text-ink-secondary tabular-nums">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Spacing Scale ruler */}
              <div className="mt-7">
                <h3 className="text-[13.5px] font-semibold text-navy">
                  Spacing Scale
                </h3>
                <div className="relative mt-4">
                  <div
                    aria-hidden="true"
                    className="absolute left-2 right-2 bottom-[7px] h-[1.5px] bg-[var(--color-signal-blue-200)]"
                  />
                  <div className="relative flex items-end justify-between gap-1">
                    {SPACING_SCALE.map((step, idx) => {
                      const dotSize = 6 + idx * 2;
                      return (
                        <div
                          key={step.label}
                          className="flex flex-col items-center gap-2.5"
                        >
                          <span className="text-[11.5px] font-medium text-navy/85 tabular-nums">
                            {step.label}
                          </span>
                          <span className="flex h-4 items-center justify-center">
                            <span
                              className="block rounded-full bg-signal-blue shadow-[0_0_0_2px_rgba(255,255,255,0.9)]"
                              style={{
                                width: `${dotSize}px`,
                                height: `${dotSize}px`,
                              }}
                            />
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Callout box */}
            <div className="flex items-center gap-3 rounded-[var(--radius-lg)] border border-white/90 bg-[var(--color-surface-tinted)] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[#DDE7FC] text-signal-blue">
                <LayoutGrid size={20} strokeWidth={1.75} aria-hidden="true" />
              </div>
              <p className="text-[12px] font-medium leading-[1.45] text-navy/85">
                Use consistent spacing for a clean and modern layout.
              </p>
            </div>
          </GlassPanel>
        </div>

        {/* Bottom Row: 4. Components | 5. Effects */}
        <div className="mt-4 grid grid-cols-1 gap-4 lg:mt-5 lg:grid-cols-[0.95fr_2.69fr] lg:gap-5">
          {/* 4. Components */}
          <GlassPanel className="flex flex-col justify-between gap-4">
            <PanelHeader
              title="4. Components"
              subtitle="Elegant. Functional. Consistent."
            />

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                variant="primary"
                size="md"
                rightIcon={<ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />}
                className="flex-1 min-w-[132px]"
              >
                Get Started
              </Button>
              <Button
                variant="outline"
                size="md"
                rightIcon={<ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />}
                className="flex-1 min-w-[126px]"
              >
                Learn More
              </Button>
            </div>

            <div className="flex items-center justify-between gap-2">
              <IconButton variant="surface" aria-label="Code">
                <CodeXml size={18} strokeWidth={1.75} aria-hidden="true" />
              </IconButton>
              <IconButton variant="tinted" aria-label="Cloud upload">
                <CloudUpload size={18} strokeWidth={1.75} aria-hidden="true" />
              </IconButton>
              <IconButton variant="tinted" aria-label="Layout grid">
                <LayoutGrid size={17} strokeWidth={1.75} aria-hidden="true" />
              </IconButton>
              <IconButton variant="surface" aria-label="Analytics trend">
                <TrendingUp size={18} strokeWidth={1.75} aria-hidden="true" />
              </IconButton>
            </div>

            <div className="flex items-center gap-3">
              <SearchInput
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onClear={() => setSearchValue("")}
                placeholder="Search..."
                wrapperClassName="flex-1"
              />
              <Toggle
                checked={toggleOn}
                onCheckedChange={setToggleOn}
                label="Enable preview feature"
              />
            </div>
          </GlassPanel>

          {/* 5. Effects */}
          <GlassPanel className="flex flex-col gap-4">
            <PanelHeader
              title="5. Effects"
              subtitle="Subtle depth and elegance"
            />

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.55fr_0.65fr_0.82fr] xl:items-center">
              {/* 3 effect tiles */}
              <div className="grid grid-cols-3 gap-3">
                <div className="flex flex-col gap-2">
                  <div className="relative aspect-[1.08/1] overflow-hidden rounded-[var(--radius-lg)] border border-white/95 bg-white shadow-[var(--shadow-subtle)]">
                    <Image
                      src="/design-system/wave-header-light.jpg"
                      alt="Abstract Waves"
                      fill
                      sizes="(max-width: 768px) 30vw, 180px"
                      className="object-cover object-right scale-110"
                    />
                  </div>
                  <span className="text-[12px] font-medium text-navy">
                    Abstract Waves
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="relative aspect-[1.08/1] overflow-hidden rounded-[var(--radius-lg)] border border-white/95 bg-white shadow-[var(--shadow-subtle)]">
                    <Image
                      src="/design-system/wave-glass.jpg"
                      alt="Glass Effect"
                      fill
                      sizes="(max-width: 768px) 30vw, 180px"
                      className="object-cover"
                    />
                  </div>
                  <span className="text-[12px] font-medium text-navy">
                    Glass Effect
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="relative aspect-[1.08/1] overflow-hidden rounded-[var(--radius-lg)] border border-white/95 bg-white shadow-[var(--shadow-subtle)]">
                    <LinePatternGraphic />
                  </div>
                  <span className="text-[12px] font-medium text-navy">
                    Line Pattern
                  </span>
                </div>
              </div>

              {/* Color Overlays */}
              <div className="flex flex-col items-start xl:items-center xl:border-l xl:border-[var(--color-border-subtle)] xl:pl-5">
                <h3 className="text-[13px] font-semibold text-navy">
                  Color Overlays
                </h3>
                <div
                  aria-label="Translucent Signal Blue overlays from 5 percent to 15 percent opacity"
                  className="mt-4 flex items-center"
                >
                  <span className="h-16 w-16 rounded-full bg-signal-blue/12 ring-1 ring-white/50 sm:h-[72px] sm:w-[72px]" />
                  <span className="-ml-9 h-16 w-16 rounded-full bg-signal-blue/20 ring-1 ring-white/50 sm:h-[72px] sm:w-[72px]" />
                  <span className="-ml-9 h-16 w-16 rounded-full bg-signal-blue/34 ring-1 ring-white/60 sm:h-[72px] sm:w-[72px]" />
                </div>
                <p className="mt-4 text-[12px] font-medium text-navy/85">
                  Opacity: 5% – 15%
                </p>
              </div>

              {/* Key Visual Elements */}
              <div className="xl:border-l xl:border-[var(--color-border-subtle)] xl:pl-5">
                <h3 className="text-[13px] font-semibold text-navy">
                  Key Visual Elements
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {KEY_VISUAL_ELEMENTS.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-[12.5px] font-medium text-navy/85"
                    >
                      <CircleCheck
                        size={16}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="shrink-0 text-signal-blue"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </GlassPanel>
        </div>
      </div>
    </div>
  );
}
