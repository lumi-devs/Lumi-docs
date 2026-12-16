import { Banner } from "fumadocs-ui/components/banner";

export const LUMI_VERSION = "v2.1.0";

export function VersionBanner() {
  return (
    <Banner id="lumi-version-banner">
      <span>
        <strong>Lumi {LUMI_VERSION}</strong> — Self-hosted modular Discord bot (
        <a
          href="https://github.com/lumi-devs/Lumi/tree/v2/develop"
          className="underline"
          target="_blank"
          rel="noreferrer"
        >
          v2/develop
        </a>
        ) · Dashboard ships separately at{" "}
        <a
          href="https://github.com/lumi-devs/lumi-dashboard"
          className="underline"
          target="_blank"
          rel="noreferrer"
        >
          lumi-dashboard
        </a>
        .
      </span>
    </Banner>
  );
}
