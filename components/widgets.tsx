import { activity, conversations, type Lead } from "../lib/data";
import type { Agent } from "../lib/agents";
import Link from "next/link";
export const ActivityFeed = () => <ul className="space-y-3 text-sm">{activity.map(a => <li key={a} className="border-l-2 border-brand pl-3">{a}</li>)}</ul>;
export const ConversationPreview = () => <ul className="divide-y divide-line">{conversations.map(c => <li key={c.name}><Link href="/dashboard/conversations" className="block py-3 hover:text-mint"><span className="flex justify-between text-sm font-medium">{c.name}<span className="text-mute">{c.time}</span></span><span className="block truncate text-sm text-mute">{c.messages.at(-1)?.text}</span></Link></li>)}</ul>;
export const AgentStatus = ({ agent }: { agent: Pick<Agent, "name" | "active"> }) => <span className="flex items-center gap-2 text-sm"><i className={`size-2 rounded-full ${agent.active ? "bg-mint" : "bg-mute"}`} />{agent.name}: {agent.active ? "Active" : "Paused"}</span>;
export function LeadTable({ rows }: { rows: Lead[] }) {
  if (!rows.length) return <p className="py-6 text-center text-mute">No leads match. Clear the search or choose another status.</p>;
  return <div className="overflow-x-auto"><table className="w-full min-w-[560px] text-left text-sm"><thead className="text-mute"><tr>{["Name","Company","Source","Score","Status"].map(h => <th key={h} className="pb-3 font-medium">{h}</th>)}</tr></thead><tbody>{rows.map(l => <tr key={l.name} className="border-t border-line hover:bg-white/[.03]"><td className="py-3 font-medium">{l.name}</td><td>{l.company}</td><td className="text-mute">{l.source}</td><td className="tabular-nums">{l.score}</td><td className={l.status === "Booked" ? "text-mint" : ""}>{l.status}</td></tr>)}</tbody></table></div>;
}
