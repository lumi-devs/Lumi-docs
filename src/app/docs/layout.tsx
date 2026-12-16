import { DocsLayout } from "fumadocs-ui/layouts/docs";
import type { ReactNode } from "react";
import { LUMI_VERSION, VersionBanner } from "@/components/version-banner";
import { source } from "@/lib/source";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <VersionBanner />
      <DocsLayout
        tree={source.pageTree}
        nav={{
          title: (
            <span className="flex items-center gap-2 font-semibold">
              <span>Lumi Docs</span>
              <span className="rounded-md bg-indigo-500/15 px-1.5 py-0.5 font-mono text-xs text-indigo-300">
                {LUMI_VERSION}
              </span>
            </span>
          ),
        }}
        themeSwitch={{ enabled: false }}
        links={[
          {
            text: "GitHub",
            url: "https://github.com/lumi-devs/Lumi",
            external: true,
          },
          {
            text: "Dashboard",
            url: "https://github.com/lumi-devs/lumi-dashboard",
            external: true,
          },
        ]}
      >
        {children}
      </DocsLayout>
    </>
  );
}
