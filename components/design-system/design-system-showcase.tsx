"use client";

import { useState } from "react";
import { Badge, SegmentedControl } from "@/components/ui";
import { ComponentsBoard } from "./components-board";
import { StatesAndTokensMatrix } from "./states-and-tokens-matrix";
import { TokensBoard } from "./tokens-board";

type ViewMode = "all" | "tokens" | "components" | "states";

export function DesignSystemShowcase() {
  const [view, setView] = useState<ViewMode>("all");

  return (
    <main className="mx-auto flex w-full max-w-[1440px] flex-col gap-5 px-3 py-4 sm:gap-6 sm:px-6 sm:py-6">
      {/* Compact Dev-Only Toolbar */}
      <div className="nt-glass-panel flex flex-col gap-3 rounded-[var(--radius-xl)] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge variant="solid" size="sm">
            DEV ONLY
          </Badge>
          <h1 className="font-display text-[13.5px] font-semibold text-navy">
            NUTONE Design System Preview
          </h1>
          <span className="hidden text-[12px] text-ink-secondary md:inline">
            — Compare boards against design system 1 &amp; 2 on desktop and phone
          </span>
        </div>

        <div className="overflow-x-auto nt-scrollbar pb-0.5 sm:pb-0">
          <SegmentedControl
            size="sm"
            value={view}
            onChange={setView}
            aria-label="Design system view mode"
            options={[
              { label: "All", value: "all" },
              { label: "Tokens (1)", value: "tokens" },
              { label: "Components (2)", value: "components" },
              { label: "States", value: "states" },
            ]}
          />
        </div>
      </div>

      {(view === "all" || view === "tokens") && (
        <section aria-label="Design Tokens Board">
          <TokensBoard />
        </section>
      )}

      {(view === "all" || view === "components") && (
        <section aria-label="UI Component System Board">
          <ComponentsBoard />
        </section>
      )}

      {(view === "all" || view === "states") && (
        <section aria-label="Extended Tokens and Component States">
          <StatesAndTokensMatrix />
        </section>
      )}
    </main>
  );
}
