"use client";
import { useState } from "react";
import { Card, Title } from "../../../components/ui";
import { LeadTable } from "../../../components/widgets";
import { leads } from "../../../lib/data";
export default function Leads() {
  const [q, setQ] = useState(""); const [s, setS] = useState("All");
  const rows = leads.filter(l => (s === "All" || l.status === s) && `${l.name} ${l.company}`.toLowerCase().includes(q.toLowerCase()));
  const f = "rounded-lg border border-line bg-side px-3 py-2 text-sm";
  return <><Title text="Leads" sub="A sample of your latest leads." /><Card><div className="mb-4 flex flex-wrap gap-2"><input aria-label="Search leads" placeholder="Search name or company" value={q} onChange={e => setQ(e.target.value)} className={f} /><select aria-label="Status" value={s} onChange={e => setS(e.target.value)} className={f}>{["All","New","Qualified","Booked"].map(o => <option key={o}>{o}</option>)}</select></div><LeadTable rows={rows} /></Card></>;
}
