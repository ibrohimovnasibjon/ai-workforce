"use client";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { useState } from "react";
import { conversations } from "../lib/data";
export default function HeroPreview() {
  const [i, setI] = useState(0);
  return <MotionConfig reducedMotion="user"><div className="rounded-2xl border border-line bg-side p-3 shadow-2xl shadow-black/50"><p className="px-2 pb-3 text-sm text-mute">Try it: pick a sample conversation</p><div className="flex flex-wrap gap-2">{conversations.map((c, n) => <button type="button" key={c.name} aria-pressed={i === n} onClick={() => setI(n)} className={`rounded-lg px-3 py-1.5 text-sm ${i === n ? "bg-brand" : "bg-card text-mute"}`}>{c.name}</button>)}</div><div className="mt-3 min-h-56 rounded-xl bg-card p-4"><AnimatePresence mode="wait"><motion.ul key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-3">{conversations[i].messages.map(m => <li key={m.text} className={`max-w-[85%] rounded-xl px-4 py-2 text-sm ${m.from === "agent" ? "ml-auto bg-brand" : "bg-side"}`}>{m.text}</li>)}</motion.ul></AnimatePresence></div></div></MotionConfig>;
}
