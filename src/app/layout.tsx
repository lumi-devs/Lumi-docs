import type { Metadata } from "next";
import { RootProvider } from "fumadocs-ui/provider/next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Lumi Docs",
    template: "%s — Lumi Docs",
  },
  description: "Self-host, configure, and extend Lumi, the modular Discord bot.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <RootProvider
          theme={{ defaultTheme: "dark", forcedTheme: "dark", enableSystem: false }}
          search={{ options: { type: "static" } }}
        >
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
