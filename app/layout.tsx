import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Deprecation Impact Tracker",
  description: "Track API deprecations across your entire tech stack. Monitor breaking changes, sunset dates, and plan migrations before they break your app."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7c7bafb2-09b7-4d6a-b26e-cd3e67d314ee"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
