import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Startup Runway Stress Tester",
  description: "Monte Carlo simulation of burn rate scenarios with hiring plans and revenue projections. Know your runway before it's too late."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="09def845-cc11-4e8b-8b5b-9b485f32f2a4"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
