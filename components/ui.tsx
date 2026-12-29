import Link from "next/link";
export function Button({ href, onClick, ghost, submit, disabled, children }: { href?: string; onClick?: () => void; ghost?: boolean; submit?: boolean; disabled?: boolean; children: React.ReactNode }) {
  const c = `inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition disabled:opacity-50 ${ghost ? "border border-line hover:bg-white/5" : "bg-brand hover:brightness-110"}`;
  return href ? <Link href={href} className={c}>{children}</Link> : <button type={submit ? "submit" : "button"} disabled={disabled} onClick={onClick} className={c}>{children}</button>;
}
export function Card({ title, children, className = "" }: { title?: string; children: React.ReactNode; className?: string }) {
  return <section className={`min-w-0 rounded-xl border border-line bg-card p-5 ${className}`}>{title && <h2 className="mb-4 font-semibold">{title}</h2>}{children}</section>;
}
export const Title = ({ text, sub }: { text: string; sub: string }) => <div className="mb-6"><h1 className="text-2xl font-semibold tracking-tight">{text}</h1><p className="mt-1 text-mute">{sub}</p></div>;
export const StatCard = ({ label, value }: { label: string; value: string }) => <Card><p className="text-sm text-mute">{label}</p><p className="mt-2 text-3xl font-semibold tabular-nums">{value}</p></Card>;
