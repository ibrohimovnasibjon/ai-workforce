"use client";
import { useState } from "react";
import { AGENT_TYPES, LANGUAGES, PERSONALITIES, type AgentInput } from "../../lib/agents";
import { Button } from "../ui";
import Modal from "./Modal";

const blank: AgentInput = { name: "", type: "Sales Agent", description: "", instructions: "", personality: "Professional", language: "English", welcome: "", goals: "" };
const steps = [["Basics", ["name","type","description"]], ["Behavior", ["instructions","personality","language"]], ["Conversation", ["welcome","goals"]]] as const;
const fields: Record<keyof AgentInput, { label: string; max?: number; rows?: number; options?: readonly string[] }> = {
  name: { label: "Agent name", max: 60 }, type: { label: "Agent type", options: AGENT_TYPES }, description: { label: "Agent description", max: 240, rows: 3 },
  instructions: { label: "System instructions", max: 4000, rows: 6 }, personality: { label: "AI personality", options: PERSONALITIES }, language: { label: "Primary language", options: LANGUAGES },
  welcome: { label: "Welcome message", max: 300, rows: 3 }, goals: { label: "Agent goals (one per line)", max: 1000, rows: 4 },
};

export default function AgentForm({ initial, onClose, onSave }: { initial?: AgentInput; onClose: () => void; onSave: (v: AgentInput) => Promise<boolean> }) {
  const start = initial ?? blank;
  const [v, setV] = useState<AgentInput>({ ...blank, ...start });
  const [step, setStep] = useState(0);
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const keys = steps[step][1];
  const close = () => { const dirty = (Object.keys(blank) as (keyof AgentInput)[]).some(k => v[k] !== start[k]); if (!dirty || window.confirm("Discard your changes?")) onClose(); };
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (keys.some(k => !v[k].trim())) return setTried(true);
    setTried(false);
    if (step < steps.length - 1) return setStep(step + 1);
    setBusy(true);
    const clean = Object.fromEntries((Object.keys(blank) as (keyof AgentInput)[]).map(k => [k, v[k].trim()])) as unknown as AgentInput;
    if (await onSave(clean)) onClose(); else { setBusy(false); setFailed(true); }
  };
  return <Modal title={initial ? "Edit agent" : "Create new agent"} onClose={close}>
    <p className="mb-4 text-sm text-mute" aria-live="polite">Step {step + 1} of {steps.length}: {steps[step][0]}</p>
    <form onSubmit={submit} noValidate className="space-y-4">
      {keys.map(k => {
        const f = fields[k]; const bad = tried && !v[k].trim();
        const props = { id: k, value: v[k], maxLength: f.max, required: true, "aria-invalid": bad, "aria-describedby": bad ? `${k}-error` : undefined, className: `mt-1 w-full rounded-lg border bg-side px-3 py-2 ${bad ? "border-red-400" : "border-line"}`, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setV({ ...v, [k]: e.target.value }) };
        return <div key={k}><label htmlFor={k} className="text-sm font-medium">{f.label}</label>
          {f.options ? <select {...props}>{f.options.map(o => <option key={o}>{o}</option>)}</select> : f.rows ? <textarea {...props} rows={f.rows} /> : <input {...props} />}
          {bad && <p id={`${k}-error`} role="alert" className="mt-1 text-sm text-red-400">Enter the {f.label.toLowerCase().replace(" (one per line)", "")}.</p>}</div>;
      })}
      {failed && <p role="alert" className="text-sm text-red-400">The agent wasn’t saved. Check that browser storage is allowed, then try again.</p>}
      <div className="flex justify-between gap-2 pt-2"><Button ghost onClick={step ? () => { setStep(step - 1); setTried(false); } : close}>{step ? "Back" : "Cancel"}</Button><Button submit disabled={busy}>{step < 2 ? "Continue" : initial ? "Save changes" : "Create agent"}</Button></div>
    </form>
  </Modal>;
}
