import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FormFill Pro — Auto-fill checkout forms across any website",
  description: "Browser extension that detects checkout forms and prefills payment and shipping data. Save time on every online purchase."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c747552f-5f28-4148-8cbb-848a663f87c4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
