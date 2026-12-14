"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { AuthCard, PasswordField, SubmitButton, TextField } from "@/components/auth/auth-ui";
import { AUTH } from "@/data/content";

type Values = { email: string; password: string };

export function LoginForm() {
  const router = useRouter();
  const [values, setValues] = useState<Values>({ email: "", password: "" });

  // TODO: check the credentials against the login API once the backend (Prisma + auth) is built.
  // For now, the button goes straight to the dashboard.
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/dashboard");
  }

  return (
    <AuthCard title={AUTH.login.title} lead={AUTH.login.lead}>
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <TextField
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={(email) => setValues((v) => ({ ...v, email }))}
        />
        <PasswordField
          label="Password"
          name="password"
          autoComplete="current-password"
          placeholder="Your password"
          value={values.password}
          onChange={(password) => setValues((v) => ({ ...v, password }))}
        />

        <div className="pt-2">
          <SubmitButton loading={false}>{AUTH.login.cta}</SubmitButton>
        </div>
      </form>

      <p className="mt-8 border-t border-border pt-6 text-center text-sm text-muted-foreground">
        {AUTH.login.switchText}{" "}
        <Link href={AUTH.login.switchLink.href} className="font-semibold text-foreground underline-offset-4 hover:underline">
          {AUTH.login.switchLink.label}
        </Link>
      </p>
    </AuthCard>
  );
}
