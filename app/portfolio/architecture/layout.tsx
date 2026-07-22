import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "KAV Architecture — Portfolio Concept",
  description: "An interactive architecture portfolio concept exploring projects, process and fit.",
};

export default function ArchitectureLayout({ children }: Readonly<{ children: ReactNode }>) {
  return children;
}
