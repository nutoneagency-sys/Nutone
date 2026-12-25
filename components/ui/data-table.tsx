"use client";

import { EllipsisVertical } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { StatusDot, type StatusTone } from "./status-dot";

export interface ProjectRow {
  id: string;
  name: string;
  status: string;
  tone: StatusTone;
  date: string;
  thumbnail?: string;
}

export interface DataTableProps {
  rows: ProjectRow[];
  onRowAction?: (row: ProjectRow, action: string) => void;
  emptyMessage?: string;
  className?: string;
}

export function DataTable({
  rows,
  onRowAction,
  emptyMessage = "No projects yet.",
  className,
}: DataTableProps) {
  const [openRowId, setOpenRowId] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openRowId) return;
    const onOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenRowId(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenRowId(null);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [openRowId]);

  return (
    <div className={cn("w-full overflow-x-auto nt-scrollbar", className)}>
      <table className="w-full min-w-[296px] border-collapse text-left">
        <thead>
          <tr className="border-b border-[var(--color-border-subtle)] text-[11px] font-semibold text-navy/85">
            <th className="py-2 pr-2 font-semibold">Project</th>
            <th className="py-2 px-1.5 font-semibold">Status</th>
            <th className="py-2 px-1.5 font-semibold">Date</th>
            <th className="py-2 pl-1.5 text-right font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--color-border-subtle)] text-[11.5px]">
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={4}
                className="py-8 text-center text-[12.5px] text-ink-muted"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr
                key={row.id}
                className="transition-colors duration-[var(--duration-fast)] ease-[var(--ease-frequency)] hover:bg-white/60"
              >
                <td className="py-2.5 pr-2">
                  <div className="flex items-center gap-2.5">
                    <span className="relative h-6 w-8 shrink-0 overflow-hidden rounded-[6px] bg-navy shadow-[0_2px_6px_-2px_rgba(11,15,26,0.22)]">
                      <Image
                        src={row.thumbnail ?? "/design-system/wave-deep-blue.jpg"}
                        alt=""
                        fill
                        sizes="32px"
                        className="object-cover"
                      />
                    </span>
                    <span className="font-medium text-navy whitespace-nowrap">
                      {row.name}
                    </span>
                  </div>
                </td>
                <td className="py-2.5 px-2">
                  <StatusDot tone={row.tone} label={row.status} />
                </td>
                <td className="py-2.5 px-2 text-ink-secondary whitespace-nowrap tabular-nums">
                  {row.date}
                </td>
                <td className="relative py-2.5 pl-2 text-right">
                  <button
                    type="button"
                    aria-label={`Actions for ${row.name}`}
                    aria-expanded={openRowId === row.id}
                    onClick={() =>
                      setOpenRowId((cur) => (cur === row.id ? null : row.id))
                    }
                    className="nt-focus-ring inline-flex h-7 w-7 items-center justify-center rounded-full text-navy/70 transition-[color,background-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-frequency)] hover:bg-navy/[0.06] hover:text-navy cursor-pointer"
                  >
                    <EllipsisVertical size={15} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                  {openRowId === row.id && (
                    <div
                      ref={menuRef}
                      role="menu"
                      className="absolute right-2 top-[calc(100%-4px)] z-30 min-w-[128px] overflow-hidden rounded-[var(--radius-md)] border border-white/95 bg-white/96 p-1 text-left shadow-[var(--shadow-dropdown)] backdrop-blur-md"
                    >
                      {["View", "Edit", "Archive"].map((action) => (
                        <button
                          key={action}
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            onRowAction?.(row, action);
                            setOpenRowId(null);
                          }}
                          className="flex w-full rounded-[6px] px-2.5 py-1.5 text-[12px] font-medium text-navy/85 transition-colors duration-[var(--duration-fast)] ease-[var(--ease-frequency)] hover:bg-signal-blue-50 hover:text-signal-blue-700 cursor-pointer"
                        >
                          {action}
                        </button>
                      ))}
                    </div>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
