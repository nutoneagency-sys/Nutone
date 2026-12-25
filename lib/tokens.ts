export interface ColorToken {
  name: string;
  variable: string;
  hex: string;
  usage: string;
  bordered?: boolean;
}

export interface TypeScaleToken {
  label: string;
  token: string;
  size: string;
  lineHeight: string;
  weight: number;
  family: "display" | "sans";
  sample: string;
  tracking?: string;
}

export interface SpacingToken {
  label: string;
  px: number;
  variable: string;
}

export interface RadiusToken {
  name: string;
  value: string;
  variable: string;
}

export interface GlowToken {
  name: string;
  variable: string;
  value: string;
  usage: string;
}

export const CORE_COLORS: ColorToken[] = [
  {
    name: "Navy",
    variable: "--color-navy",
    hex: "#0B0F1A",
    usage: "Primary headings, secondary actions, high-contrast ink",
  },
  {
    name: "Signal Blue",
    variable: "--color-signal-blue",
    hex: "#4169E1",
    usage: "Primary CTAs, active indicators, links, frequency accents (CSS var uses oklch(0.56 0.24 262.16))",
  },
  {
    name: "Silver",
    variable: "--color-silver",
    hex: "#A7A9AC",
    usage: "Metadata, muted UI labels, subtle icons & dividers",
  },
  {
    name: "Off White",
    variable: "--color-off-white",
    hex: "#F5F6F9",
    usage: "Subtle surface washes, quiet backgrounds, secondary tracks",
    bordered: true,
  },
  {
    name: "White",
    variable: "--color-white",
    hex: "#FFFFFF",
    usage: "Elevated cards, glass highlights, inverse button text",
    bordered: true,
  },
];

export const SEMANTIC_COLORS: ColorToken[] = [
  {
    name: "Info",
    variable: "--color-info",
    hex: "#2563EB",
    usage: "Informational alerts, in-progress states, helpful notices",
  },
  {
    name: "Success",
    variable: "--color-success",
    hex: "#16A34A",
    usage: "Completed actions, live & online presence indicators",
  },
  {
    name: "Warning",
    variable: "--color-warning",
    hex: "#F59E0B",
    usage: "Caution notices and items needing review",
  },
  {
    name: "Error",
    variable: "--color-error",
    hex: "#DC2626",
    usage: "Validation errors, destructive states, failures",
  },
  {
    name: "Completed",
    variable: "--color-completed",
    hex: "#7C3AED",
    usage: "Completed project milestone indicator",
  },
];

export const GRADIENT_TOKENS = [
  {
    name: "Cobalt Wave",
    variable: "--gradient-wave-deep",
    image: "/design-system/wave-deep-blue.jpg",
    description: "Deep sapphire to Signal Blue luminous silk wave",
  },
  {
    name: "Airy Wave",
    variable: "--gradient-wave-light",
    image: "/design-system/wave-glass.jpg",
    description: "Soft ice-white translucent glass refraction",
  },
  {
    name: "Midnight Wave",
    variable: "--gradient-wave-dark",
    image: "/design-system/wave-dark.jpg",
    description: "Navy #0B0F1A base with glowing blue frequency trails",
  },
];

export const TYPE_SCALE: TypeScaleToken[] = [
  {
    label: "Display",
    token: "--text-display",
    size: "64px",
    lineHeight: "1.10",
    weight: 700,
    family: "display",
    sample: "Display",
    tracking: "-0.025em",
  },
  {
    label: "H1",
    token: "--text-h1",
    size: "48px",
    lineHeight: "1.15",
    weight: 600,
    family: "display",
    sample: "H1",
    tracking: "-0.022em",
  },
  {
    label: "H2",
    token: "--text-h2",
    size: "36px",
    lineHeight: "1.20",
    weight: 600,
    family: "display",
    sample: "H2",
    tracking: "-0.018em",
  },
  {
    label: "H3",
    token: "--text-h3",
    size: "30px",
    lineHeight: "1.25",
    weight: 600,
    family: "display",
    sample: "H3",
    tracking: "-0.015em",
  },
  {
    label: "H4",
    token: "--text-h4",
    size: "24px",
    lineHeight: "1.30",
    weight: 600,
    family: "display",
    sample: "H4",
    tracking: "-0.012em",
  },
  {
    label: "H5",
    token: "--text-h5",
    size: "20px",
    lineHeight: "1.35",
    weight: 600,
    family: "display",
    sample: "H5",
    tracking: "-0.01em",
  },
  {
    label: "H6",
    token: "--text-h6",
    size: "18px",
    lineHeight: "1.40",
    weight: 600,
    family: "display",
    sample: "H6",
    tracking: "-0.005em",
  },
  {
    label: "Body Large",
    token: "--text-body-lg",
    size: "18px",
    lineHeight: "1.65",
    weight: 500,
    family: "sans",
    sample: "Body Large",
  },
  {
    label: "Body",
    token: "--text-body",
    size: "16px",
    lineHeight: "1.60",
    weight: 500,
    family: "sans",
    sample: "Body",
  },
  {
    label: "Small",
    token: "--text-small",
    size: "14px",
    lineHeight: "1.50",
    weight: 500,
    family: "sans",
    sample: "Small",
  },
  {
    label: "Caption",
    token: "--text-caption",
    size: "12px",
    lineHeight: "1.45",
    weight: 500,
    family: "sans",
    sample: "Caption",
  },
];

export const SPACING_BLOCKS: SpacingToken[] = [
  { label: "4px", px: 4, variable: "--spacing-1" },
  { label: "8px", px: 8, variable: "--spacing-2" },
  { label: "12px", px: 12, variable: "--spacing-3" },
  { label: "16px", px: 16, variable: "--spacing-4" },
  { label: "24px", px: 24, variable: "--spacing-6" },
  { label: "32px", px: 32, variable: "--spacing-8" },
];

export const SPACING_SCALE: SpacingToken[] = [
  { label: "8", px: 8, variable: "--spacing-2" },
  { label: "12", px: 12, variable: "--spacing-3" },
  { label: "16", px: 16, variable: "--spacing-4" },
  { label: "24", px: 24, variable: "--spacing-6" },
  { label: "32", px: 32, variable: "--spacing-8" },
  { label: "48", px: 48, variable: "--spacing-12" },
  { label: "64", px: 64, variable: "--spacing-16" },
];

export const RADIUS_TOKENS: RadiusToken[] = [
  { name: "XS", value: "4px", variable: "--radius-xs" },
  { name: "SM", value: "8px", variable: "--radius-sm" },
  { name: "MD", value: "12px", variable: "--radius-md" },
  { name: "LG", value: "16px", variable: "--radius-lg" },
  { name: "XL", value: "20px", variable: "--radius-xl" },
  { name: "2XL", value: "24px", variable: "--radius-2xl" },
  { name: "Pill", value: "9999px", variable: "--radius-pill" },
];

export const GLOW_TOKENS: GlowToken[] = [
  {
    name: "Signal Glow SM",
    variable: "--glow-signal-sm",
    value: "0 6px 18px -4px rgba(65, 105, 225, 0.42)",
    usage: "Small active buttons, toggles, icon tabs",
  },
  {
    name: "Signal Glow MD",
    variable: "--glow-signal-md",
    value: "0 10px 28px -4px rgba(65, 105, 225, 0.48)",
    usage: "Primary CTA buttons & active stepper nodes",
  },
  {
    name: "Signal Glow LG",
    variable: "--glow-signal-lg",
    value: "0 16px 42px -6px rgba(65, 105, 225, 0.52)",
    usage: "Primary hover elevation & featured highlights",
  },
  {
    name: "Signal Focus Ring",
    variable: "--glow-focus",
    value: "0 0 0 3px rgba(65, 105, 225, 0.28)",
    usage: "Accessible keyboard focus-visible indicator",
  },
  {
    name: "Signal Dot Halo",
    variable: "--glow-signal-dot",
    value: "0 0 0 4px rgba(65, 105, 225, 0.18)",
    usage: "Sparkline terminal dot & slider thumb glow",
  },
  {
    name: "Success Dot Halo",
    variable: "--glow-success-dot",
    value: "0 0 0 4px rgba(22, 163, 74, 0.18)",
    usage: "Online presence badge pulse halo",
  },
  {
    name: "Navy Elevation",
    variable: "--glow-navy-sm",
    value: "0 8px 22px -6px rgba(11, 15, 26, 0.36)",
    usage: "Secondary Navy buttons & dark CTAs",
  },
];

export const KEY_VISUAL_ELEMENTS = [
  "Frequency-inspired waves",
  "Subtle blue accents",
  "Glass and light effects",
  "Clean composition",
  "Abstract, not generic",
];
