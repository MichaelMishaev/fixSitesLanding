import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "NURA Restaurant — Portfolio Concept",
  description: "A cinematic restaurant portfolio concept moving naturally from atmosphere to reservation.",
};

export default function RestaurantLayout({ children }: Readonly<{ children: ReactNode }>) {
  return children;
}
