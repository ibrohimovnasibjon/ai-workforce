"use client";
import { useState } from "react";
import AnalyticsChart from "../../../components/AnalyticsChart";
import { Button, Card, Title } from "../../../components/ui";
import { trend } from "../../../lib/data";
export default function Analytics() {
  const [m, setM] = useState(6);
  const rows = trend.slice(-m); const sum = (k: "leads" | "qualified") => rows.reduce((t, r) => t + Number(r[k]), 0);
  return <><Title text="Analytics" sub="Lead volume and qualification over time." /><div className="mb-4 flex gap-2">{[3, 6].map(n => <Button key={n} ghost={m !== n} onClick={() => setM(n)}>Last {n} months</Button>)}</div><Card title={`${sum("qualified")} of ${sum("leads")} leads qualified`}><AnalyticsChart months={m} /></Card></>;
}
