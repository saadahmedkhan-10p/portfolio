import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: "Saad Ahmed Khan — Staff Test Consultant",
  description:
    "Saad Ahmed Khan is a Staff Test Consultant and QA Automation Engineer with 10+ years of experience in quality engineering, test automation and AI-augmented engineering.",
  openGraph: {
    title: "Saad Ahmed Khan — Engineering Quality",
    description: "Staff Test Consultant | QA Automation Engineer",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
