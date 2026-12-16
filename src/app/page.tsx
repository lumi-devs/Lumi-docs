import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Music,
  Pin,
  Shield,
  Sliders,
  Terminal,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Lumi Documentation",
  description:
    "Self-hosted modular Discord bot documentation: security, moderation, synced lyrics, sticky messages, permits, and add-ons.",
};

const ecosystemCards = [
  {
    title: "Anti-Nuke & Betrayal Guard",
    description:
      "Per-action velocity limits, Main Roles permission stripping, mention protection, and panic lockdown.",
    href: "/docs/guides/betrayal-guard",
    icon: Shield,
  },
  {
    title: "Sticky Messages & Utility",
    description:
      "Auto-reposting sticky notices with template variables, AFK, reminders, snipe, and TempVC.",
    href: "/docs/guides/sticky-messages",
    icon: Pin,
  },
  {
    title: "Music & Synced Lyrics",
    description:
      "Lavalink v4 playback via Shoukaku with live-updating synced lyrics, audio filters, and queues.",
    href: "/docs/getting-started/introduction",
    icon: Music,
  },
  {
    title: "Numbered Permits & Branding",
    description:
      "Granular command permits without real Discord permissions, plus per-server bot branding in /lumi.",
    href: "/docs/guides/server-branding",
    icon: Sliders,
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-20">
      <div className="inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium"
        style={{
          borderColor: "var(--accent-border)",
          background: "var(--accent-soft)",
          color: "var(--accent-strong)",
        }}
      >
        <Terminal size={13} />
        <span>Lumi v2 · Bun · TypeScript · PostgreSQL · Redis</span>
      </div>

      <h1
        className="mt-6 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl"
        style={{ color: "var(--fg)" }}
      >
        Modular Discord automation,{" "}
        <span style={{ color: "var(--accent-strong)" }}>built to self-host.</span>
      </h1>

      <p
        className="mt-5 max-w-2xl text-lg leading-relaxed"
        style={{ color: "var(--fg-muted)" }}
      >
        Configure 27 toggleable modules per server from Discord&apos;s{" "}
        <code className="rounded bg-white/5 px-1.5 py-0.5 text-sm">/lumi</code>{" "}
        panel or connect an external dashboard over the authenticated HTTP RPC
        bridge.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/docs/getting-started/introduction"
          className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          style={{ background: "var(--accent)" }}
        >
          <BookOpen size={15} />
          Explore Documentation
          <ArrowRight size={15} />
        </Link>
        <a
          href="https://github.com/lumi-devs/Lumi"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-white/5"
          style={{ borderColor: "var(--border-soft)", color: "var(--fg)" }}
        >
          GitHub Repository
        </a>
        <a
          href="https://github.com/lumi-devs/lumi-dashboard"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-white/5"
          style={{ borderColor: "var(--border-soft)", color: "var(--fg)" }}
        >
          Web Dashboard
        </a>
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-2">
        {ecosystemCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.href}
              className="group rounded-xl border p-5 transition-colors hover:border-indigo-400/40"
              style={{
                borderColor: "var(--border-soft)",
                background: "var(--bg-raise)",
              }}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-lg"
                  style={{
                    background: "var(--accent-soft)",
                    color: "var(--accent-strong)",
                  }}
                >
                  <Icon size={16} />
                </span>
                <h2
                  className="text-base font-semibold"
                  style={{ color: "var(--fg)" }}
                >
                  {card.title}
                </h2>
              </div>
              <p
                className="mt-2.5 text-sm leading-relaxed"
                style={{ color: "var(--fg-muted)" }}
              >
                {card.description}
              </p>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
