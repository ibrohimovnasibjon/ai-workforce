"use client";
import { useCallback, useEffect, useState } from "react";
import { agentRepository, type Agent, type AgentRepository } from "./agents";

export function useAgents() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    try { setAgents(await agentRepository.list()); setState("ready"); }
    catch { setState("error"); }
  }, []);
  // State is set only once the repository answers, and not after unmounting.
  useEffect(() => {
    let cancelled = false;
    agentRepository.list().then(
      list => { if (!cancelled) { setAgents(list); setState("ready"); } },
      () => { if (!cancelled) setState("error"); },
    );
    return () => { cancelled = true; };
  }, []);
  const run = async (action: (r: AgentRepository) => Promise<void>) => {
    try { await action(agentRepository); setError(""); await load(); return true; }
    catch { setError("Your change wasn't saved. Check that browser storage is allowed and not full, then try again."); return false; }
  };
  return { agents, state, error, run };
}
