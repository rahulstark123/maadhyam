"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";
import { AuthCard, ChoicePills, Notice, PasswordField, SubmitButton, TextField } from "@/components/auth/auth-ui";
import { AUTH } from "@/data/content";
import { isValidEmail } from "@/lib/validation";

type Values = { name: string; email: string; password: string; role: string };
type Errors = Partial<Record<keyof Values, string>>;

export function SignupForm() {
  const [values, setValues] = useState<Values>({ name: "", email: "", password: "", role: "both" });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  function validate(): Errors {
    const next: Errors = {};
    if (values.name.trim().length < 2) next.name = AUTH.errors.name;
    if (!isValidEmail(values.email)) next.email = AUTH.errors.email;
    if (values.password.length < 8) next.password = AUTH.errors.passwordShort;
    return next;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(null);
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    // TODO: create the account through the signup API once the backend (Prisma + auth) is built.
    await new Promise((resolve) => setTimeout(resolve, 500));
    setSubmitting(false);
    setNotice(AUTH.notLive);
  }

  return (
    <AuthCard title={AUTH.signup.title} lead={AUTH.signup.lead}>
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <TextField
          label="Full name"
          name="name"
          autoComplete="name"
          placeholder="Your name"
          value={values.name}
          onChange={(name) => setValues((v) => ({ ...v, name }))}
          error={errors.name}
        />
        <TextField
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={(email) => setValues((v) => ({ ...v, email }))}
          error={errors.email}
        />
        <PasswordField
          label="Password"
          name="password"
          autoComplete="new-password"
          placeholder="Create a password"
          hint={AUTH.signup.passwordHint}
          value={values.password}
          onChange={(password) => setValues((v) => ({ ...v, password }))}
          error={errors.password}
        />
        <ChoicePills
          label={AUTH.signup.roleLabel}
          name="role"
          options={AUTH.signup.roles}
          value={values.role}
          onChange={(role) => setValues((v) => ({ ...v, role }))}
        />

        <div className="pt-2">
          <SubmitButton loading={submitting}>{AUTH.signup.cta}</SubmitButton>
        </div>
      </form>

      {notice && <Notice>{notice}</Notice>}

      <p className="mt-8 border-t border-border pt-6 text-center text-sm text-muted-foreground">
        {AUTH.signup.switchText}{" "}
        <Link href={AUTH.signup.switchLink.href} className="font-semibold text-foreground underline-offset-4 hover:underline">
          {AUTH.signup.switchLink.label}
        </Link>
      </p>
    </AuthCard>
  );
}
