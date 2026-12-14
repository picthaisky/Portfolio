"use client";

import Image from "next/image";
import { useId, useRef, type ReactNode } from "react";

export function DiagramViewer({ title, label, close, children, preview }: {
  preview?: string;
  title: string;
  label: string;
  close: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  return (
    <>
      <button type="button" aria-haspopup="dialog" aria-label={`${label}: ${title}`}
        onClick={() => dialog.current?.showModal()}
        className={preview
          ? "group/art relative -mx-6 -mt-6 mb-5 cursor-zoom-in overflow-hidden bg-[#07172c] text-white"
          : "mt-4 inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-accent px-4 py-2 text-sm font-semibold text-accent hover:bg-accent-soft"}>
        {preview && <Image src={preview} alt="" unoptimized width={840} height={400}
          className="w-full motion-safe:transition-transform motion-safe:duration-300 group-hover/art:scale-105" />}
        <span className={preview
          ? "absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-lg border border-sky-300/40 bg-[#07172c] px-2 py-1 text-xs font-semibold"
          : "inline-flex items-center gap-2"}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4" />
        </svg>
        {label}
        </span>
      </button>
      <dialog ref={dialog} aria-labelledby={id} className="m-auto max-h-[92dvh] w-[96vw] max-w-7xl overscroll-contain rounded-2xl bg-background text-foreground shadow-xl backdrop:bg-slate-950/70">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-border bg-surface p-4">
          <h2 id={id} className="font-semibold sm:text-xl">{title}</h2>
          <button type="button" onClick={() => dialog.current?.close()}
            className="min-h-11 shrink-0 cursor-pointer rounded-xl bg-accent px-4 font-semibold text-on-accent">{close} ×</button>
        </div>
        <div className="p-4 sm:p-7">{children}</div>
      </dialog>
    </>
  );
}
