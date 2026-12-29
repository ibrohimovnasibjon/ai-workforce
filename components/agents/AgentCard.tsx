import type { Agent } from "../../lib/agents";
import { Button, Card } from "../ui";
import { AgentStatus } from "../widgets";
export const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
export default function AgentCard({ agent, onView, onEdit, onDelete, onToggle }: { agent: Agent; onView: () => void; onEdit: () => void; onDelete: () => void; onToggle: () => void }) {
  return <Card className="flex flex-col transition hover:border-brand/60">
    <h2 className="text-lg font-semibold break-words">{agent.name}</h2><p className="mb-2 text-sm text-mute">{agent.type}</p><AgentStatus agent={agent} />
    <p className="my-3 flex-1 text-sm text-mute break-words">{agent.description}</p>
    <p className="mb-4 text-sm">{agent.conversations} conversations, created {formatDate(agent.createdAt)}</p>
    <div className="flex flex-wrap gap-2"><Button onClick={onView}>View details</Button><Button ghost onClick={onEdit}>Edit</Button><Button ghost onClick={onToggle}>{agent.active ? "Pause" : "Resume"}</Button><Button ghost onClick={onDelete}>Delete</Button></div>
  </Card>;
}
