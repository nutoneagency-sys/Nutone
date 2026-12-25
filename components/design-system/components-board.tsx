"use client";

import {
  ArrowRight,
  Bookmark,
  Home,
  LayoutGrid,
  Mail,
  Search,
  Settings,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import {
  Alert,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Checkbox,
  Chip,
  CircularProgress,
  DataTable,
  DialogCard,
  FrequencyChart,
  GlassPanel,
  IconButton,
  IconTabBar,
  Input,
  LinearProgress,
  MediaCard,
  MobileMenuCard,
  Modal,
  Navbar,
  NutoneLogo,
  PasswordInput,
  PlayButton,
  ProjectCard,
  Radio,
  RangeSlider,
  SearchInput,
  SegmentedControl,
  Select,
  StatusDot,
  Stepper,
  Toggle,
  type AlertVariant,
  type ProjectRow,
} from "@/components/ui";

const NAV_ITEMS = [
  { label: "Products", hasDropdown: true },
  { label: "Solutions" },
  { label: "About" },
  { label: "Blog" },
];

const SELECT_OPTIONS = [
  { label: "Option One", value: "one" },
  { label: "Option Two", value: "two" },
  { label: "Option Three", value: "three" },
];

const TABLE_ROWS: ProjectRow[] = [
  {
    id: "nutone",
    name: "NUTONE Website",
    status: "Live",
    tone: "live",
    date: "Dec 12, 2025",
    thumbnail: "/design-system/wave-deep-blue.jpg",
  },
  {
    id: "3legant",
    name: "3legant E-commerce",
    status: "In Progress",
    tone: "in-progress",
    date: "Dec 10, 2025",
    thumbnail: "/design-system/wave-dark.jpg",
  },
  {
    id: "streamvibe",
    name: "StreamVibe",
    status: "Completed",
    tone: "completed",
    date: "Dec 5, 2025",
    thumbnail: "/design-system/wave-deep-blue.jpg",
  },
  {
    id: "reflect",
    name: "Reflect Clone",
    status: "Live",
    tone: "live",
    date: "Dec 1, 2025",
    thumbnail: "/design-system/wave-dark.jpg",
  },
];

const STEPPER_STEPS = [
  { label: "Account" },
  { label: "Details" },
  { label: "Complete" },
];

const INITIAL_ALERTS: Array<{ id: AlertVariant; message: string }> = [
  { id: "info", message: "Information message goes here." },
  { id: "success", message: "Success message goes here." },
  { id: "warning", message: "Warning message goes here." },
  { id: "error", message: "Error message goes here." },
];

import { CardHeading } from "./card-heading";

export function ComponentsBoard() {
  const [btnToggle, setBtnToggle] = useState(true);
  const [formToggle, setFormToggle] = useState(true);
  const [rememberMe, setRememberMe] = useState(true);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [radioChoice, setRadioChoice] = useState<"a" | "b">("a");
  const [selectedOption, setSelectedOption] = useState("one");
  const [showChip, setShowChip] = useState(true);
  const [dismissedAlerts, setDismissedAlerts] = useState<AlertVariant[]>([]);
  const [currentStep, setCurrentStep] = useState(2);
  const [sliderValue, setSliderValue] = useState(2150);
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const [activeTab, setActiveTab] = useState("home");
  const [modalOpen, setModalOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [searchValue, setSearchValue] = useState("");

  const visibleAlerts = INITIAL_ALERTS.filter(
    (a) => !dismissedAlerts.includes(a.id)
  );

  const flashNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => {
      setNotice((cur) => (cur === msg ? null : cur));
    }, 1800);
  };

  return (
    <div className="relative overflow-hidden rounded-[var(--radius-2xl)] border border-white/80 bg-[#F3F6FC] shadow-[var(--shadow-modal)]">
      {/* Top-right wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-6 h-[190px] w-[58%] max-w-[700px] opacity-90 sm:h-[220px]"
      >
        <Image
          src="/design-system/wave-header-light.jpg"
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 700px"
          className="object-cover object-right-top mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F3F6FC] via-[#F3F6FC]/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F3F6FC] via-transparent to-transparent" />
      </div>

      <div className="relative z-10 p-4 sm:p-5 lg:p-6">
        {/* Header */}
        <header className="flex flex-col gap-4 pb-6 lg:flex-row lg:items-center lg:gap-6">
          <NutoneLogo size="md" showTagline showDivider />
          <div className="flex items-center gap-5 lg:border-l lg:border-navy/20 lg:pl-6">
            <div>
              <h2 className="font-display text-[22px] font-semibold tracking-[-0.025em] leading-[1.15] text-navy sm:text-[26px]">
                UI Component System
              </h2>
              <p className="mt-1 text-[13px] text-ink-secondary">
                Consistent. Modern. Elegant.
              </p>
            </div>
          </div>
          {notice && (
            <div className="lg:ml-auto">
              <Badge variant="soft">{notice}</Badge>
            </div>
          )}
        </header>

        {/* Row 1: Buttons | Inputs & Forms | Selects & Dropdowns | Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-[1.24fr_1.16fr_0.78fr_0.96fr]">
          {/* Buttons */}
          <GlassPanel padding="sm" className="flex flex-col justify-between gap-5">
            <CardHeading>Buttons</CardHeading>

            <div className="flex flex-wrap items-start justify-center gap-2">
              <div className="flex flex-col items-center gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  rightIcon={<ArrowRight size={12} strokeWidth={1.75} aria-hidden="true" />}
                  className="px-3 text-[11.5px] gap-1"
                >
                  Get Started
                </Button>
                <span className="text-[11px] font-medium text-ink-secondary">
                  Primary
                </span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  rightIcon={<ArrowRight size={12} strokeWidth={1.75} aria-hidden="true" />}
                  className="px-3 text-[11.5px] gap-1"
                >
                  Learn More
                </Button>
                <span className="text-[11px] font-medium text-ink-secondary">
                  Secondary
                </span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  rightIcon={<ArrowRight size={12} strokeWidth={1.75} aria-hidden="true" />}
                  className="px-3 text-[11.5px] gap-1"
                >
                  Contact Us
                </Button>
                <span className="text-[11px] font-medium text-ink-secondary">
                  Outline
                </span>
              </div>
            </div>

            <div className="grid grid-cols-5 items-end gap-1.5 pt-1">
              <div className="flex flex-col items-center gap-2">
                <IconButton variant="primary" aria-label="Primary next arrow">
                  <ArrowRight size={17} strokeWidth={1.75} aria-hidden="true" />
                </IconButton>
                <span className="text-[10px] font-medium text-ink-secondary text-center">
                  Icon Button
                </span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <IconButton variant="tinted" aria-label="Soft next arrow">
                  <ArrowRight size={17} strokeWidth={1.75} aria-hidden="true" />
                </IconButton>
                <span className="text-[10px] font-medium text-ink-secondary text-center">
                  Icon Button
                </span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <IconButton variant="surface" aria-label="Grid view">
                  <LayoutGrid size={16} strokeWidth={1.75} aria-hidden="true" />
                </IconButton>
                <span className="text-[10px] font-medium text-ink-secondary text-center">
                  Square
                </span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <PlayButton aria-label="Play preview" />
                <span className="text-[10px] font-medium text-ink-secondary text-center">
                  Play
                </span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-10 items-center">
                  <Toggle
                    checked={btnToggle}
                    onCheckedChange={setBtnToggle}
                    label="Button panel toggle"
                  />
                </div>
                <span className="text-[10px] font-medium text-ink-secondary text-center">
                  Toggle
                </span>
              </div>
            </div>
          </GlassPanel>

          {/* Inputs & Forms */}
          <GlassPanel className="flex flex-col justify-between gap-4">
            <CardHeading>Inputs &amp; Forms</CardHeading>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[1.52fr_1fr]">
              <div className="space-y-2.5">
                <Input
                  type="email"
                  placeholder="Email address..."
                  leftIcon={<Mail size={15} strokeWidth={1.75} aria-hidden="true" />}
                  size="sm"
                />
                <PasswordInput placeholder="Password" size="sm" />
                <SearchInput
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onClear={() => setSearchValue("")}
                  placeholder="Search..."
                  size="sm"
                />
              </div>

              <div className="flex flex-col gap-2.5">
                <Button
                  variant="auth-primary"
                  size="md"
                  fullWidth
                  onClick={() => flashNotice("Sign In clicked")}
                >
                  Sign In
                </Button>
                <Button
                  variant="auth-secondary"
                  size="md"
                  fullWidth
                  onClick={() => flashNotice("Sign Up clicked")}
                >
                  Sign Up
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-3.5">
                <Checkbox
                  checked={rememberMe}
                  onCheckedChange={setRememberMe}
                  label="Remember me"
                />
                <Checkbox
                  checked={acceptTerms}
                  onCheckedChange={setAcceptTerms}
                  label="Accept terms"
                />
              </div>

              <div className="flex items-center gap-2.5">
                <Toggle
                  checked={formToggle}
                  onCheckedChange={setFormToggle}
                  size="sm"
                  label="Form notification toggle"
                />
                <Radio
                  name="ds-demo-radio"
                  value="a"
                  checked={radioChoice === "a"}
                  onChange={() => setRadioChoice("a")}
                  aria-label="Option A"
                />
                <Radio
                  name="ds-demo-radio"
                  value="b"
                  checked={radioChoice === "b"}
                  onChange={() => setRadioChoice("b")}
                  aria-label="Option B"
                />
              </div>
            </div>
          </GlassPanel>

          {/* Selects & Dropdowns */}
          <GlassPanel className="flex flex-col justify-between gap-4">
            <CardHeading>Selects &amp; Dropdowns</CardHeading>

            <Select
              options={SELECT_OPTIONS}
              value={selectedOption}
              onChange={setSelectedOption}
              placeholder="Select option"
              keepOpen
              menuMode="inline"
              aria-label="Example dropdown"
            />

            <div className="flex items-center gap-2 pt-1">
              {showChip ? (
                <Chip onRemove={() => setShowChip(false)}>Technology</Chip>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowChip(true)}
                  className="text-[11.5px] font-medium text-signal-blue hover:underline cursor-pointer"
                >
                  Restore chip
                </button>
              )}
            </div>
          </GlassPanel>

          {/* Cards */}
          <GlassPanel className="flex flex-col gap-3.5">
            <CardHeading>Cards</CardHeading>
            <ProjectCard
              title="NUTONE Project"
              description="A modern digital experience built with passion."
              badge="Featured"
              onAction={() => flashNotice("Opened NUTONE Project")}
            />
          </GlassPanel>
        </div>

        {/* Row 2: Navigation | Modals & Dialogs | Alerts & Notifications | Badges & Tags */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-[1.48fr_1.30fr_0.92fr_0.62fr]">
          {/* Navigation */}
          <GlassPanel padding="sm" className="flex flex-col justify-between gap-4">
            <CardHeading>Navigation</CardHeading>

            <Navbar
              items={NAV_ITEMS}
              ctaLabel="Get Started"
              compact
              onCtaClick={() => setModalOpen(true)}
              onItemClick={(item) => flashNotice(`Nav: ${item.label}`)}
            />

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-[0.82fr_1fr] sm:items-center">
              <MobileMenuCard
                items={NAV_ITEMS}
                ctaLabel="Get Started"
                onClose={() => flashNotice("Menu closed")}
                onCtaClick={() => setModalOpen(true)}
                onItemClick={(item) => flashNotice(`Menu: ${item.label}`)}
              />

              <div className="flex items-center sm:justify-center">
                <Breadcrumb
                  items={[
                    { label: "Home" },
                    { label: "Products" },
                    { label: "Detail" },
                  ]}
                  onNavigate={(item) => flashNotice(`Breadcrumb: ${item.label}`)}
                />
              </div>
            </div>
          </GlassPanel>

          {/* Modals & Dialogs */}
          <GlassPanel padding="sm" className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <CardHeading>Modals &amp; Dialogs</CardHeading>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="text-[11.5px] font-medium text-signal-blue hover:underline cursor-pointer"
              >
                Open live modal
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <DialogCard
                variant="welcome"
                title="Welcome to NUTONE"
                description="A new tone to your ideas."
                primaryActionLabel="Get Started"
                onClose={() => flashNotice("Welcome dialog dismissed")}
                onPrimaryAction={() => setModalOpen(true)}
              />
              <DialogCard
                variant="success"
                title="Success!"
                description="Your action has been completed successfully."
                primaryActionLabel="OK"
                onPrimaryAction={() => flashNotice("Action confirmed")}
              />
            </div>
          </GlassPanel>

          {/* Alerts & Notifications */}
          <GlassPanel className="flex flex-col gap-3.5">
            <div className="flex items-center justify-between gap-2">
              <CardHeading>Alerts &amp; Notifications</CardHeading>
              {dismissedAlerts.length > 0 && (
                <button
                  type="button"
                  onClick={() => setDismissedAlerts([])}
                  className="text-[11px] font-medium text-signal-blue hover:underline cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="flex flex-col gap-2.5">
              {visibleAlerts.map((alert) => (
                <Alert
                  key={alert.id}
                  variant={alert.id}
                  dismissible
                  onDismiss={() =>
                    setDismissedAlerts((prev) => [...prev, alert.id])
                  }
                >
                  {alert.message}
                </Alert>
              ))}
              {visibleAlerts.length === 0 && (
                <p className="py-6 text-center text-[12px] text-ink-muted">
                  All notifications dismissed.
                </p>
              )}
            </div>
          </GlassPanel>

          {/* Badges & Tags */}
          <GlassPanel className="flex flex-col gap-5">
            <CardHeading>Badges &amp; Tags</CardHeading>

            <div className="flex flex-wrap gap-2">
              <Badge variant="solid">New</Badge>
              <Badge variant="soft">Featured</Badge>
              <Badge variant="lavender">Popular</Badge>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="neutral">Technology</Badge>
              <Badge variant="neutral">Design</Badge>
              <Badge variant="neutral">UI/UX</Badge>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <StatusDot tone="active" label="Active" />
              <StatusDot tone="online" label="Online" halo />
            </div>
          </GlassPanel>
        </div>

        {/* Row 3: Tables | Progress & Indicators | Avatars & Media | Interactive Elements */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-[1.28fr_1.12fr_0.82fr_0.96fr]">
          {/* Tables */}
          <GlassPanel padding="sm" className="flex flex-col gap-3.5">
            <CardHeading>Tables</CardHeading>
            <DataTable
              rows={TABLE_ROWS}
              onRowAction={(row, action) =>
                flashNotice(`${action}: ${row.name}`)
              }
            />
          </GlassPanel>

          {/* Progress & Indicators */}
          <GlassPanel padding="sm" className="flex flex-col justify-between gap-4">
            <CardHeading>Progress &amp; Indicators</CardHeading>

            <div className="flex flex-col items-center gap-3.5 sm:flex-row sm:items-start">
              <CircularProgress value={78} size={78} label="Progress" />

              <div className="flex w-full flex-1 flex-col gap-4 pt-1">
                <LinearProgress value={72} label="Upload progress" />
                <Stepper
                  steps={STEPPER_STEPS}
                  currentStep={currentStep}
                  onStepChange={setCurrentStep}
                />
              </div>
            </div>

            <FrequencyChart />
          </GlassPanel>

          {/* Avatars & Media */}
          <GlassPanel className="flex flex-col justify-between gap-4">
            <CardHeading>Avatars &amp; Media</CardHeading>

            <div className="flex items-center justify-between gap-2">
              <Avatar variant="brand" alt="NUTONE wave emblem" />
              <Avatar variant="monogram" label="A" />
              <Avatar
                variant="image"
                src="/design-system/wave-deep-blue.jpg"
                alt="Wave horizon avatar"
              />
              <Avatar variant="count" label="+3" />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <MediaCard
                src="/design-system/wave-glass.jpg"
                alt="Translucent blue glass wave art"
              />
              <MediaCard
                src="/design-system/architecture-glass.jpg"
                alt="Modern glass building architecture"
              />
            </div>
          </GlassPanel>

          {/* Interactive Elements */}
          <GlassPanel className="relative flex flex-col justify-between gap-5 pr-7">
            <CardHeading>Interactive Elements</CardHeading>

            <RangeSlider
              value={sliderValue}
              min={500}
              max={5000}
              step={50}
              onChange={setSliderValue}
              label="Project budget range"
            />

            <div className="flex justify-center">
              <SegmentedControl
                options={[
                  { label: "Monthly", value: "monthly" },
                  { label: "Yearly", value: "yearly" },
                ]}
                value={billing}
                onChange={setBilling}
                aria-label="Billing interval"
              />
            </div>

            <IconTabBar
              value={activeTab}
              onChange={setActiveTab}
              items={[
                {
                  id: "home",
                  label: "Home",
                  icon: <Home size={17} strokeWidth={1.85} aria-hidden="true" />,
                },
                {
                  id: "search",
                  label: "Search",
                  icon: <Search size={17} strokeWidth={1.75} aria-hidden="true" />,
                },
                {
                  id: "saved",
                  label: "Bookmarks",
                  icon: <Bookmark size={17} strokeWidth={1.75} aria-hidden="true" />,
                },
                {
                  id: "settings",
                  label: "Settings",
                  icon: <Settings size={17} strokeWidth={1.75} aria-hidden="true" />,
                },
              ]}
            />

            {/* Decorative scrollbar rail matching Design System 2 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-5 right-3 top-14 w-[4px] rounded-full bg-navy/[0.08]"
            >
              <span className="block h-[42%] w-full rounded-full bg-navy/75" />
            </div>
          </GlassPanel>
        </div>
      </div>

      {/* Live interactive modal overlay demo */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        <DialogCard
          variant="welcome"
          title="Welcome to NUTONE"
          description="Live interactive overlay modal using the exact glass surface, glow, and focus tokens."
          primaryActionLabel="Got It"
          onClose={() => setModalOpen(false)}
          onPrimaryAction={() => setModalOpen(false)}
        />
      </Modal>
    </div>
  );
}
