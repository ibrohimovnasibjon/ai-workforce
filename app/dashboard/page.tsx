import AnalyticsChart from "../../components/AnalyticsChart";
import AgentStatusList from "../../components/agents/AgentStatusList";
import { Card, StatCard, Title } from "../../components/ui";
import { ActivityFeed, ConversationPreview, LeadTable } from "../../components/widgets";
import { leads, stats } from "../../lib/data";
export default function Overview() {
  return <><Title text="Good morning, Alex" sub="Here's what's happening with your AI workforce today." />
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map(([l, v]) => <StatCard key={l} label={l} value={v} />)}</div>
    <div className="mt-4 grid gap-4 xl:grid-cols-3">
      <Card title="Leads performance" className="xl:col-span-2"><AnalyticsChart /></Card>
      <Card title="AI agent activity"><ActivityFeed /><div className="mt-5 space-y-2 border-t border-line pt-4"><AgentStatusList /></div></Card>
      <Card title="Recent leads" className="xl:col-span-2"><LeadTable rows={leads} /></Card>
      <Card title="Recent conversations"><ConversationPreview /></Card>
    </div></>;
}
