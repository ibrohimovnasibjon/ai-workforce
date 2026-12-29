"use client";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { trend } from "../lib/data";
export default function AnalyticsChart({ months = 6 }: { months?: number }) {
  return <div className="h-64" role="img" aria-label="Monthly total and qualified leads"><ResponsiveContainer><AreaChart data={trend.slice(-months)} margin={{ left: -20 }}>
    <CartesianGrid stroke="#ffffff12" vertical={false} /><XAxis dataKey="month" stroke="#929BB0" /><YAxis stroke="#929BB0" />
    <Tooltip contentStyle={{ background: "#101522", border: "1px solid #ffffff12" }} />
    <Area dataKey="leads" name="Leads" stroke="#7657FF" fill="#7657FF33" /><Area dataKey="qualified" name="Qualified" stroke="#00D6A3" fill="#00D6A322" />
  </AreaChart></ResponsiveContainer></div>;
}
