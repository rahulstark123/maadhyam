"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { StatusBadge } from "@/components/app/ui";
import { CURRENT_USER_ID } from "@/lib/mock-data";
import { formatDateTime, formatRupees } from "@/lib/format";
import type { Task, TaskStatus } from "@/lib/types";

const STEPS: { status: TaskStatus; label: string; hint: string }[] = [
  { status: "open", label: "Posted", hint: "Amount held in escrow" },
  { status: "accepted", label: "Accepted", hint: "A helper is on it" },
  { status: "submitted", label: "Marked done", hint: "Waiting for the poster" },
  { status: "completed", label: "Paid", hint: "Released to the helper" },
];

const ORDER: TaskStatus[] = ["open", "accepted", "submitted", "completed"];

function Timeline({ status }: { status: TaskStatus }) {
  const current = ORDER.indexOf(status);
  return (
    <ol className="grid gap-6 sm:grid-cols-4">
      {STEPS.map((step, index) => {
        const done = current >= index;
        return (
          <li key={step.status} className="flex gap-3 sm:flex-col sm:gap-3">
            <span
              className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${
                done ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"
              }`}
              aria-hidden="true"
            >
              {done ? <Check className="size-4" /> : index + 1}
            </span>
            <div>
              <p className={`text-sm font-semibold ${done ? "" : "text-muted-foreground"}`}>{step.label}</p>
              <p className="text-xs text-muted-foreground">{step.hint}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function TaskActions({ initial }: { initial: Task }) {
  const [status, setStatus] = useState<TaskStatus>(initial.status);
  const [doerId, setDoerId] = useState<string | null>(initial.doerId);
  const [message, setMessage] = useState<string | null>(null);

  const isPoster = initial.posterId === CURRENT_USER_ID;
  const isDoer = doerId === CURRENT_USER_ID;

  function act(next: TaskStatus, note: string, nextDoer?: string | null) {
    setStatus(next);
    if (nextDoer !== undefined) setDoerId(nextDoer);
    setMessage(note);
  }

  // Which button, if any, the signed-in person can press right now.
  let primary: { label: string; onClick: () => void; tone?: "danger" } | null = null;
  let info: string | null = null;

  if (status === "open") {
    if (isPoster) {
      primary = { label: "Cancel task", tone: "danger", onClick: () => act("cancelled", "Task cancelled. The held amount is returned to your wallet.") };
    } else {
      primary = {
        label: "Accept task",
        onClick: () => act("accepted", "You accepted this task. Check the details and reach out to the poster.", CURRENT_USER_ID),
      };
    }
  } else if (status === "accepted") {
    if (isDoer) {
      primary = { label: "Mark as done", onClick: () => act("submitted", "Marked as done. The poster will confirm and release your payment.") };
    } else if (isPoster) {
      info = "A helper has accepted this task. You will be asked to confirm once they mark it done.";
    }
  } else if (status === "submitted") {
    if (isPoster) {
      primary = {
        label: "Confirm and release payment",
        onClick: () => act("completed", "Payment released to the helper. Thanks for using Maadhyam."),
      };
    } else if (isDoer) {
      info = "You marked this as done. Waiting for the poster to confirm.";
    }
  } else if (status === "completed") {
    info = "This task is complete and the payment has been released.";
  } else if (status === "cancelled") {
    info = "This task was cancelled.";
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <StatusBadge status={status} />
        {message && <span className="text-sm text-muted-foreground" role="status">{message}</span>}
      </div>

      {status !== "cancelled" && (
        <div className="rounded-3xl border-2 border-border bg-card p-6">
          <Timeline status={status} />
        </div>
      )}

      {(primary || info) && (
        <div className="flex flex-col gap-4 rounded-3xl border-2 border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
          {info ? <p className="text-sm leading-relaxed text-muted-foreground">{info}</p> : <span />}
          {primary && (
            <button
              type="button"
              onClick={primary.onClick}
              className={`inline-flex h-12 shrink-0 items-center justify-center rounded-full px-7 text-sm font-medium shadow-lg shadow-black/10 transition-transform hover:-translate-y-0.5 ${
                primary.tone === "danger"
                  ? "border border-border text-foreground hover:bg-muted"
                  : "bg-primary text-primary-foreground"
              }`}
            >
              {primary.label}
            </button>
          )}
        </div>
      )}

      <p className="text-xs leading-relaxed text-muted-foreground">
        Posted {formatDateTime(initial.postedAt)} · Amount {formatRupees(initial.amount)} · Scheduled {formatDateTime(initial.scheduledAt)}
      </p>
    </div>
  );
}
