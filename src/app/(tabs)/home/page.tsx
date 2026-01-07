import { Metadata } from "next";
import Home from "@/domains/home/home";

export const metadata: Metadata = {
  title: "Home - Lucky10",
  description: "Lucky10 lottery home page",
};

export default function HomePage() {
  return <Home />
}
