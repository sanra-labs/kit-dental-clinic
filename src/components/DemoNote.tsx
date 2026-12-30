"use client";

import { useId, useRef } from "react";
import { demoNotes } from "@/content/site";
import { buttonClass } from "@/components/ui/Button";

/**
 * A button that explains what it would do on a real site. The clinic is fictional,
 * so nothing here may open a real chat, call or email.
 */
export function DemoNote({
  note,
  className,
  children,
  ...rest
}: {
  note: keyof typeof demoNotes;
  className?: string;
  children: React.ReactNode;
} & Pick<React.ComponentProps<"button">, "aria-label" | "aria-hidden" | "tabIndex">) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const { title, text } = demoNotes[note];

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => dialog.current?.showModal()}
        {...rest}
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto w-[min(26rem,calc(100%-2rem))] rounded-[var(--radius-card)] bg-white text-left text-ink backdrop:bg-ink/60"
      >
        <div className="p-6 sm:p-8">
          <h2 id={titleId} className="font-display text-2xl font-bold">
            {title}
          </h2>
          <p className="mt-3 text-base font-normal text-muted">{text}</p>
          <form method="dialog" className="mt-6">
            <button className={buttonClass("secondary")}>Got it</button>
          </form>
        </div>
      </dialog>
    </>
  );
}
