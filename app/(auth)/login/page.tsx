import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to your Maadhyam account to find and manage local tasks.",
};

export default function LoginPage() {
  return <LoginForm />;
}
