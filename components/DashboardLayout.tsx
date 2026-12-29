"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BarChart3, Bot, Calendar, CircleHelp, LayoutGrid, Menu, MessageSquare, Settings, Users, X } from "lucide-react";
const main = [["Overview","",LayoutGrid],["AI Agents","/agents",Bot],["Conversations","/conversations",MessageSquare],["Leads","/leads",Users],["Appointments","/appointments",Calendar],["Analytics","/analytics",BarChart3]] as const;
function Sidebar({ close }: { close: () => void }) {
  const path = usePathname();
  const item = (label: string, href: string, Icon: typeof Bot) => <Link key={label} href={href} onClick={close} aria-current={path === href ? "page" : undefined} className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${path === href ? "bg-brand/20 text-white" : "text-mute hover:bg-white/5 hover:text-white"}`}><Icon size={18} />{label}</Link>;
  return <nav aria-label="Dashboard" className="flex h-full flex-col gap-1 p-4"><Link href="/" className="mb-6 px-3 font-bold">AI Workforce</Link>{main.map(([l, h, I]) => item(l, `/dashboard${h}`, I))}<div className="mt-auto">{item("Settings", "/dashboard/settings", Settings)}{item("Help & Support", "/#faq", CircleHelp)}</div></nav>;
}
const Header = ({ open, toggle }: { open: boolean; toggle: () => void }) => <header className="flex items-center justify-between border-b border-line px-5 py-3"><button type="button" className="lg:hidden" onClick={toggle} aria-expanded={open} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button><span className="text-sm text-mute">Demo workspace</span><span className="grid size-8 place-items-center rounded-full bg-brand text-sm font-semibold" aria-label="Alex">A</span></header>;
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return <div className="min-h-screen lg:pl-60"><aside className={`fixed inset-y-0 left-0 z-20 w-60 overflow-y-auto border-r border-line bg-side lg:block ${open ? "block" : "hidden"}`}><Sidebar close={() => setOpen(false)} /></aside>{open && <button type="button" aria-label="Close navigation" className="fixed inset-0 z-10 bg-black/60 lg:hidden" onClick={() => setOpen(false)} />}<Header open={open} toggle={() => setOpen(!open)} /><main className="mx-auto max-w-6xl p-5 md:p-8">{children}</main></div>;
}
