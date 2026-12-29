"use client";
import { useState } from "react";
import AgentCard, { formatDate } from "../../../components/agents/AgentCard";
import AgentForm from "../../../components/agents/AgentForm";
import Modal from "../../../components/agents/Modal";
import { Button, Card, StatCard, Title } from "../../../components/ui";
import { AGENT_TYPES, type Agent } from "../../../lib/agents";
import { useAgents } from "../../../lib/useAgents";

type Dialog = { kind: "create" } | { kind: "view" | "edit" | "delete"; agent: Agent } | null;

export default function Agents() {
  const { agents, state, error, run } = useAgents();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [dialog, setDialog] = useState<Dialog>(null);
  const close = () => setDialog(null);
  const active = agents.filter(a => a.active).length;
  const shown = agents.filter(a => (type === "All" || a.type === type) && `${a.name} ${a.description}`.toLowerCase().includes(query.trim().toLowerCase()));

  if (state === "loading") return <p role="status" className="text-mute">Loading agents…</p>;
  if (state === "error") return <Card><p role="alert" className="mb-4">Your saved agents couldn’t be read. Allow browser storage and reload. If the data is damaged, resetting replaces it with the sample agents.</p><Button onClick={async () => { if (window.confirm("Delete all saved agents and restore the samples?") && await run(r => r.reset())) location.reload(); }}>Reset agent data</Button></Card>;

  return <>
    <div className="flex flex-wrap items-start justify-between gap-3"><Title text="AI Agents" sub="Set up and manage your agents. They are not connected to AI models yet." /><Button onClick={() => setDialog({ kind: "create" })}>Create new agent</Button></div>
    {error && <p role="alert" className="mb-4 text-red-400">{error}</p>}
    <div className="grid gap-4 sm:grid-cols-3"><StatCard label="Total agents" value={String(agents.length)} /><StatCard label="Active agents" value={String(active)} /><StatCard label="Paused agents" value={String(agents.length - active)} /></div>
    <input type="search" aria-label="Search agents" placeholder="Search agents" value={query} onChange={e => setQuery(e.target.value)} className="mt-6 w-full max-w-sm rounded-lg border border-line bg-side px-3 py-2 text-sm" />
    <div role="group" aria-label="Filter by agent type" className="my-4 flex flex-wrap gap-2">{["All", ...AGENT_TYPES].map(t => <button type="button" key={t} aria-pressed={type === t} onClick={() => setType(t)} className={`rounded-lg border px-3 py-1.5 text-sm transition ${type === t ? "border-brand bg-brand/20" : "border-line text-mute hover:text-white"}`}>{t}</button>)}</div>
    {shown.length ? <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{shown.map(a => <AgentCard key={a.id} agent={a} onView={() => setDialog({ kind: "view", agent: a })} onEdit={() => setDialog({ kind: "edit", agent: a })} onDelete={() => setDialog({ kind: "delete", agent: a })} onToggle={() => void run(r => r.update(a.id, { active: !a.active }))} />)}</div>
      : <Card><p className="text-center text-mute">{agents.length ? "No agents match. Clear the search or choose All." : "No agents yet. Create your first agent to get started."}</p></Card>}

    {dialog?.kind === "create" && <AgentForm onClose={close} onSave={v => run(r => r.create(v))} />}
    {dialog?.kind === "edit" && <AgentForm initial={dialog.agent} onClose={close} onSave={v => run(r => r.update(dialog.agent.id, v))} />}
    {dialog?.kind === "view" && <Modal title={dialog.agent.name} onClose={close}><dl className="space-y-3 text-sm">{([["Type", dialog.agent.type], ["Status", dialog.agent.active ? "Active" : "Paused"], ["Created", formatDate(dialog.agent.createdAt)], ["Conversations", dialog.agent.conversations], ["Description", dialog.agent.description], ["System instructions", dialog.agent.instructions], ["Personality", dialog.agent.personality], ["Primary language", dialog.agent.language], ["Welcome message", dialog.agent.welcome], ["Goals", dialog.agent.goals]] as const).map(([k, val]) => <div key={k}><dt className="text-mute">{k}</dt><dd className="whitespace-pre-wrap break-words">{val}</dd></div>)}</dl><div className="mt-5"><Button ghost onClick={close}>Close</Button></div></Modal>}
    {dialog?.kind === "delete" && <Modal title={`Delete ${dialog.agent.name}?`} onClose={close}><p className="mb-5 text-mute">This removes the agent from this browser. You can’t undo it.</p><div className="flex justify-end gap-2"><Button ghost onClick={close}>Cancel</Button><Button onClick={async () => { await run(r => r.remove(dialog.agent.id)); close(); }}>Delete agent</Button></div></Modal>}
  </>;
}
