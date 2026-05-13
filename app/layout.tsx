import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GMB Post Scheduler – Schedule Google My Business Posts Automatically",
  description: "Create and schedule Google My Business posts, discover local events to promote, and track engagement metrics. Perfect for local businesses and marketing agencies."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="54ffc5b4-842e-4960-a873-2998cae1ace6"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
