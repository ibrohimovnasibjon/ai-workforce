"use client";
import { useEffect, useRef } from "react";
export default function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { const d = ref.current; if (d && !d.open) d.showModal(); }, []);
  return <dialog ref={ref} aria-label={title} onCancel={e => { e.preventDefault(); onClose(); }} className="m-auto max-h-[90vh] w-[min(36rem,92vw)] overflow-y-auto rounded-xl border border-line bg-card p-6 text-white backdrop:bg-black/70"><h2 className="mb-4 text-xl font-semibold break-words">{title}</h2>{children}</dialog>;
}
