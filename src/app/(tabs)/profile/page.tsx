import { Metadata } from "next";
import Profile from "@/domains/profile/profile";

export const metadata: Metadata = {
  title: "Profile - Lucky10",
  description: "View and manage your profile",
};

export default function ProfilePage() {
  return (
    <Profile />
  );
}