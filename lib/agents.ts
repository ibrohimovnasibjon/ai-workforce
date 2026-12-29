export const AGENT_TYPES = ["Sales Agent","Customer Support Agent","Marketing Agent","Operations Agent","Analytics Agent","Custom Agent"] as const;
export const PERSONALITIES = ["Professional","Friendly","Formal","Conversational"] as const;
export const LANGUAGES = ["English","Uzbek","Russian","Spanish","French","German","Arabic","Portuguese","Chinese"];

export interface AgentInput { name: string; type: (typeof AGENT_TYPES)[number]; description: string; instructions: string; personality: (typeof PERSONALITIES)[number]; language: string; welcome: string; goals: string }
export interface Agent extends AgentInput { id: string; active: boolean; createdAt: string; conversations: number }

/** Swap this implementation for API calls backed by PostgreSQL later. */
export interface AgentRepository {
  list(): Promise<Agent[]>;
  create(input: AgentInput): Promise<void>;
  update(id: string, changes: Partial<Omit<Agent, "id">>): Promise<void>;
  remove(id: string): Promise<void>;
  reset(): Promise<void>;
}

const seed: Agent[] = ([
  ["nova","Nova","Sales Agent","Answers website chat and captures leads",true,412],
  ["atlas","Atlas","Sales Agent","Qualifies prospects by budget and timing",true,286],
  ["echo","Echo","Marketing Agent","Sends follow-up emails",true,359],
  ["sage","Sage","Operations Agent","Books meetings into your calendar",false,97],
] as const).map(([id, name, type, description, active, conversations]) => ({ id, name, type, description, active, conversations, createdAt: "2026-12-01T09:00:00Z", instructions: description, personality: "Professional", language: "English", welcome: "Hello. How can I help?", goals: description }));

const KEY = "aiw.agents.v1";
function read(): Agent[] {
  const raw = localStorage.getItem(KEY);
  if (raw === null) return seed;
  const data: unknown = JSON.parse(raw);
  if (!Array.isArray(data) || !data.every(a => a && typeof a.id === "string" && typeof a.name === "string" && typeof a.description === "string")) throw new Error("Saved agent data is damaged");
  return data as Agent[];
}
const write = (agents: Agent[]) => localStorage.setItem(KEY, JSON.stringify(agents));

export const agentRepository: AgentRepository = {
  async list() { return read(); },
  async create(input) { write([{ ...input, id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, active: true, conversations: 0, createdAt: new Date().toISOString() }, ...read()]); },
  async update(id, changes) { write(read().map(a => a.id === id ? { ...a, ...changes } : a)); },
  async remove(id) { write(read().filter(a => a.id !== id)); },
  async reset() { localStorage.removeItem(KEY); },
};
