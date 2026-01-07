import { Metadata } from "next";
import Rounds from "@/domains/rounds/rounds";

export const metadata: Metadata = {
  title: "Rounds - Lucky10",
  description: "View lottery rounds and results",
};

export default function RoundsPage() {
  return (
    <Rounds />
  );
}