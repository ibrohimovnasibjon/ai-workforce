"use client";
import { useState, useSyncExternalStore } from "react";
import { Button, Card, Title } from "../../../components/ui";
const DEFAULT_NAME = "Alex's workspace";
const subscribe = (onChange: () => void) => { window.addEventListener("storage", onChange); return () => window.removeEventListener("storage", onChange); };
const readName = () => { try { return localStorage.getItem("workspace") || DEFAULT_NAME; } catch { return DEFAULT_NAME; } };
export default function Settings() {
  const stored = useSyncExternalStore(subscribe, readName, () => DEFAULT_NAME);
  const [draft, setName] = useState<string | null>(null); const [note, setNote] = useState("");
  const name = draft ?? stored;
  const save = () => { try { localStorage.setItem("workspace", name); setNote("Saved in this browser."); } catch { setNote("Could not save. Allow browser storage and try again."); } };
  return <><Title text="Settings" sub="Preferences are stored only in this browser." /><Card className="max-w-lg"><label className="block text-sm">Workspace name<input value={name} onChange={e => { setName(e.target.value); setNote(""); }} className="my-3 block w-full rounded-lg border border-line bg-side px-3 py-2" /></label><Button onClick={save}>Save changes</Button><p role="status" className="mt-3 text-sm text-mint">{note}</p></Card></>;
}
