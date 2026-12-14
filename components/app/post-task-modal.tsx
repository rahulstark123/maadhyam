"use client";

import { X } from "lucide-react";
import { createContext, type ReactNode, useCallback, useContext, useEffect, useRef, useState } from "react";
import { PostTaskForm } from "@/components/app/post-task-form";

type PostTaskContextValue = { openPostTask: () => void };

const PostTaskContext = createContext<PostTaskContextValue | null>(null);

/* Opens the "Post a task" form in a modal from anywhere inside the signed-in app. */
export function PostTaskProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openPostTask = useCallback(() => setOpen(true), []);

  // Keep the native dialog in step with state. showModal() also traps focus and locks the page behind it.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <PostTaskContext.Provider value={{ openPostTask }}>
      {children}

      <dialog
        ref={dialogRef}
        aria-labelledby="post-task-title"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          // A click on the dialog itself (not its content) is a click on the backdrop.
          if (event.target === event.currentTarget) setOpen(false);
        }}
        className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-3xl border-2 border-border bg-card p-0 text-foreground shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-border bg-card px-6 py-5 sm:px-8">
          <div>
            <span className="inline-flex rounded-full bg-tint-lilac px-3 py-1 text-xs font-bold tracking-wider text-primary uppercase">Post a task</span>
            <h2 id="post-task-title" className="mt-2 font-display text-2xl font-extrabold tracking-[-0.02em]">
              What do you need done?
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">{open && <PostTaskForm />}</div>
      </dialog>
    </PostTaskContext.Provider>
  );
}

export function usePostTask(): PostTaskContextValue {
  const ctx = useContext(PostTaskContext);
  if (!ctx) throw new Error("usePostTask must be used inside PostTaskProvider");
  return ctx;
}

/* Button that opens the modal. Looks like the primary action used across the app. */
const POST_TONE = {
  primary: "bg-primary text-primary-foreground",
  sun: "bg-sun text-[#1d1640] shadow-[0_5px_0_#c99410]",
} as const;

export function PostTaskButton({ className = "", tone = "primary" }: { className?: string; tone?: keyof typeof POST_TONE }) {
  const { openPostTask } = usePostTask();
  return (
    <button
      type="button"
      onClick={openPostTask}
      className={`btn-chunky inline-flex h-11 items-center justify-center gap-2 rounded-2xl px-6 text-sm font-bold ${POST_TONE[tone]} ${className}`}
    >
      Post a task
    </button>
  );
}
