import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "LUMA Dental — Portfolio Concept",
  description: "A calm, interactive dental-clinic portfolio concept designed around confident first steps.",
};

export default function DentalLayout({ children }: Readonly<{ children: ReactNode }>) {
  return children;
}
