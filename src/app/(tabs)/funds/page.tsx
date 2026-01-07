import { Metadata } from "next";
import Funds from "@/domains/funds/funds";

export const metadata: Metadata = {
  title: "Funds - Lucky10",
  description: "Manage your funds and transactions",
};

export default function FundsPage() {
  return (
    <Funds />
  );
}
