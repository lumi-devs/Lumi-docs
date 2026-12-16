import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BookOpen,
  Code2,
  Cpu,
  KeyRound,
  Lock,
  Music,
  Pin,
  Shield,
  ShieldAlert,
  Sparkles,
  Terminal,
} from "lucide-react";
import { LUMI_VERSION } from "@/components/version-banner";

export const metadata: Metadata = {
  title: `Lumi ${LUMI_VERSION} — Self-Hosted Discord Infrastructure`,
  description:
    "Absolute server control. Modular security, anti-nuke with betrayal guard, synced lyrics, sticky messages, numbered permits, and sandboxed add-ons.",
};

const telemetryPills = [
  { label: "Anti-Nuke", meta: "Betrayal Guard", icon: Shield },
  { label: "Main Roles", meta: "Perm Stripping", icon: Lock },
  { label: "Automod", meta: "13 Filters", icon: ShieldAlert },
  { label: "Music", meta: "Lavalink v4", icon: Music },
  { label: "Sticky", meta: "Auto Re-post", icon: Pin },
  { label: "Metrics", meta: "Prometheus", icon: Activity },
];

const stats = [
  { value: "27+", label: "Toggleable Modules", sub: "Per-server PostgreSQL state" },
  { value: "13", label: "Automod Filters", sub: "Heat-scored + blacklist" },
  { value: "0", label: "Direct DB Add-on Access", sub: "Static import sandbox" },
  { value: "100%", label: "Audit-Log Verified", sub: "Anti-nuke & Main Roles" },
];

const bentoModules = [
  {
    title: "Anti-Nuke & Betrayal Guard",
    badge: "Security",
    description:
      "Per-action minute and hour velocity limits for trusted role holders, paired with Main Roles permission stripping and mention-spam deletion.",
    href: "/docs/guides/betrayal-guard",
    icon: Shield,
  },
  {
    title: "Sticky Messages & Utility",
    badge: "Utility",
    description:
      "Persistent channel notices that automatically delete and re-post after configurable message thresholds, with template variable support.",
    href: "/docs/guides/sticky-messages",
    icon: Pin,
  },
  {
    title: "Music & Synced Lyrics",
    badge: "Audio",
    description:
      "Powered by Lavalink v4 via Shoukaku with live-updating 2-second synced LRC lyrics, audio DSP filters, queues, and session restore.",
    href: "/docs/guides/audio",
    icon: Music,
  },
  {
    title: "Numbered Permits & Branding",
    badge: "Access",
    description:
      "Grant bot-only command permits without real Discord permissions, plus customize server-specific avatar, banner, and bio in /lumi.",
    href: "/docs/guides/server-branding",
    icon: KeyRound,
  },
  {
    title: "Sandboxed Add-ons",
    badge: "SDK",
    description:
      "Author extensions with @lumi/addon-kit, scoped Redis/Postgres storage, Components V2 cards, and atomic git-backed installs.",
    href: "/docs/addons/sdk-reference",
    icon: Code2,
  },
  {
    title: "Bare-Bones Observability",
    badge: "Ops",
    description:
      "Prometheus /metrics, /healthz, and /readyz probes on :9090 alongside a rate-limited bearer-authenticated HTTP RPC bridge on :8091.",
    href: "/docs/deploy/observability",
    icon: Cpu,
  },
];

const securityFilters = [
  { name: "Main Roles Guard", desc: "Strips dangerous permissions added to protected roles or @everyone." },
  { name: "Betrayal Guard", desc: "Tracks trusted-role velocity per action type (1m / 1h windows)." },
  { name: "Anti Ban / Kick", desc: "Detects mass member removals via Discord audit logs." },
  { name: "Channel & Role Guard", desc: "Catches rapid channel or role deletions in real time." },
  { name: "Webhook & Vanity Guard", desc: "Blocks unauthorized webhook creation and vanity URL changes." },
  { name: "Quarantine & Lockdown", desc: "Isolates offenders and locks down server channels on breach." },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-grid-subtle">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/8 bg-[#05070c]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/20 font-mono text-sm font-bold text-indigo-300 ring-1 ring-indigo-500/40">
              L
            </span>
            <span className="font-semibold tracking-tight text-white">Lumi</span>
            <span className="rounded-md bg-indigo-500/15 px-1.5 py-0.5 font-mono text-[11px] text-indigo-300">
              {LUMI_VERSION}
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <Link href="/docs/getting-started/introduction" className="transition-colors hover:text-white">
              Docs
            </Link>
            <Link href="/docs/reference/commands" className="transition-colors hover:text-white">
              Commands
            </Link>
            <Link href="/docs/addons/overview" className="transition-colors hover:text-white">
              Add-ons
            </Link>
            <Link href="/docs/deploy/overview" className="transition-colors hover:text-white">
              Deploy
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/lumi-devs/Lumi"
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-lg border border-white/10 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/5 sm:inline-flex"
            >
              GitHub
            </a>
            <Link
              href="/docs/getting-started/quickstart"
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-500 px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              Get Started <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-20 sm:pt-28">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/35 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-300">
          <Sparkles size={13} />
          <span>Lumi {LUMI_VERSION} · Self-Hosted Discord Infrastructure</span>
        </div>

        <h1 className="mt-6 max-w-4xl text-5xl font-bold tracking-tight text-white sm:text-7xl">
          Absolute{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-cyan-300 bg-clip-text text-transparent">
            Control.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
          27+ toggleable modules on Bun, TypeScript, PostgreSQL, and Redis.
          Enterprise-grade Anti-Nuke with Betrayal Guard, Lavalink v4 audio with
          synced lyrics, and a clean HTTP RPC bridge for external dashboards.
        </p>

        <div className="mt-8 flex flex-wrap gap-3.5">
          <Link
            href="/docs/getting-started/introduction"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:bg-indigo-400"
          >
            <BookOpen size={16} />
            Explore Documentation
            <ArrowRight size={15} />
          </Link>
          <a
            href="https://github.com/lumi-devs/lumi-dashboard"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/[0.07]"
          >
            <Terminal size={16} />
            Web Dashboard Repo
          </a>
        </div>

        {/* Live Capability Strip */}
        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {telemetryPills.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-[#0b0f19]/90 px-3.5 py-2.5"
              >
                <Icon size={15} className="shrink-0 text-indigo-400" />
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-white">
                    {item.label}
                  </div>
                  <div className="truncate font-mono text-[11px] text-slate-400">
                    {item.meta}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="border-y border-white/8 bg-[#080b12]/90">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-12 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {s.value}
              </div>
              <div className="mt-1 text-sm font-medium text-indigo-300">
                {s.label}
              </div>
              <div className="mt-0.5 text-xs text-slate-400">{s.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture Bento */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-indigo-400">
            System Architecture
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Modular Power. Zero Bloat.
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {bentoModules.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.title}
                href={mod.href}
                className="group flex flex-col justify-between rounded-2xl border border-white/8 bg-[#0b0f19]/90 p-6 transition-all hover:border-indigo-500/40 hover:bg-[#0e1320]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-500/30">
                      <Icon size={18} />
                    </span>
                    <span className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[11px] text-slate-400">
                      {mod.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white group-hover:text-indigo-300">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {mod.description}
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300">
                  Read guide <ArrowRight size={13} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Security Deep-Dive */}
      <section className="border-t border-white/8 bg-[#070a11]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-indigo-400">
                Security Engine
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Nuke-Proof by Design.
              </h2>
            </div>
            <Link
              href="/docs/guides/main-roles"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-300 hover:text-indigo-200"
            >
              Configure Main Roles & Betrayal Guard <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {securityFilters.map((f) => (
              <div
                key={f.name}
                className="rounded-xl border border-white/8 bg-[#0b0f19] p-5"
              >
                <div className="text-sm font-semibold text-white">{f.name}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/8 bg-[#05070c]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-10 text-xs text-slate-500 sm:flex-row sm:items-center">
          <div>
            Lumi {LUMI_VERSION} · AGPL-3.0 · Self-hosted Discord Bot &amp; Documentation
          </div>
          <div className="flex flex-wrap gap-5 text-slate-400">
            <Link href="/docs/getting-started/quickstart" className="hover:text-white">
              Quickstart
            </Link>
            <Link href="/docs/addons/sdk-reference" className="hover:text-white">
              SDK
            </Link>
            <Link href="/docs/reference/rpc" className="hover:text-white">
              HTTP RPC
            </Link>
            <a href="https://github.com/lumi-devs/Lumi" target="_blank" rel="noreferrer" className="hover:text-white">
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
