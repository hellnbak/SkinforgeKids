import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SkinForge Kids | AI Minecraft Skin Builder",
  description: "Kid-safe open-source AI-style Minecraft skin builder that exports compatible 64x64 PNG skins.",
  applicationName: "SkinForge Kids",
  authors: [{ name: "Steve Manzuik" }]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
