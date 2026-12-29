"use client";
import { useState } from "react";
import { Card, Title } from "../../../components/ui";
import { conversations } from "../../../lib/data";
export default function Conversations() {
  const [i, setI] = useState(0);
  return <><Title text="Conversations" sub="Read what your agents and prospects are saying." /><div className="grid gap-4 md:grid-cols-[16rem_1fr]"><Card>{conversations.map((c, n) => <button type="button" key={c.name} aria-pressed={i === n} onClick={() => setI(n)} className={`block w-full rounded-lg p-3 text-left ${i === n ? "bg-brand/20" : "hover:bg-white/5"}`}>{c.name}<span className="block text-xs text-mute">{c.channel}, {c.time}</span></button>)}</Card><Card title={conversations[i].name}><ul className="space-y-3">{conversations[i].messages.map(m => <li key={m.text} className={`max-w-[85%] rounded-xl px-4 py-2 text-sm ${m.from === "agent" ? "ml-auto bg-brand" : "bg-side"}`}>{m.text}</li>)}</ul></Card></div></>;
}
