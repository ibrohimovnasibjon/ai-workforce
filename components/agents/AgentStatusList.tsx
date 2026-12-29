"use client";
import { useAgents } from "../../lib/useAgents";
import { AgentStatus } from "../widgets";
export default function AgentStatusList() {
  const { agents, state } = useAgents();
  if (state !== "ready") return <p className="text-sm text-mute">{state === "loading" ? "Loading agents…" : "Couldn't load agents. Open AI Agents to fix this."}</p>;
  return agents.length ? <>{agents.map(a => <AgentStatus key={a.id} agent={a} />)}</> : <p className="text-sm text-mute">No agents yet.</p>;
}
