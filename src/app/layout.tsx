import type { Metadata } from "next";
import { Fraunces, Fira_Code, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AuthSessionProvider } from "@/components/session-provider";

const bodyFont = Space_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
});

const displayFont = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
});

const monoFont = Fira_Code({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CodeSpace - Learn Every Language with AI",
  description:
    "An AI guided coding academy with visual tutoring, practice tracks, and a built-in playground.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${displayFont.variable} ${monoFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <AuthSessionProvider>
          <SiteHeader />
          <div className="flex-1 page-shell">{children}</div>
          <SiteFooter />
        </AuthSessionProvider>
      </body>
    </html>
  );
}
