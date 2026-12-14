import type { Metadata } from "next";
import { SignupForm } from "@/components/auth/signup-form";

export const metadata: Metadata = {
  title: "Sign up",
  description: "Create a Maadhyam account to post local tasks or pick them up near you.",
};

export default function SignupPage() {
  return <SignupForm />;
}
