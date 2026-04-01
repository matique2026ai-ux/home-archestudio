import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "S—ARCH Studio | Global Architecture & Design",
  description:
    "S—ARCH is a premier international architectural studio founded in 1994, with offices in Algiers, London, Dubai, and Doha.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
