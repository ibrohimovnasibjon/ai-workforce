// Demo data. Replace these exports with API calls later.
export type Status = "New" | "Qualified" | "Booked";
export interface Lead { name: string; company: string; source: string; score: number; status: Status }
export interface Conversation { name: string; channel: string; time: string; messages: { from: "lead" | "agent"; text: string }[] }
export interface Appointment { id: number; name: string; when: string; topic: string; confirmed: boolean }

export const stats = [["Total Leads", "1,284"], ["Qualified Leads", "846"], ["Conversion Rate", "24.8%"], ["Meetings Booked", "156"]] as const;
export const trend = [["Jul",142,88],["Aug",168,104],["Sep",191,123],["Oct",226,149],["Nov",260,176],["Dec",297,206]].map(([month, leads, qualified]) => ({ month, leads, qualified }));
export const leads: Lead[] = [
  { name: "Maya Chen", company: "Northwind Dental", source: "Website chat", score: 92, status: "Booked" },
  { name: "Jonas Weber", company: "Weber Solar", source: "Email", score: 84, status: "Qualified" },
  { name: "Priya Nair", company: "Lumen Realty", source: "WhatsApp", score: 77, status: "Qualified" },
  { name: "Diego Santos", company: "Santos Fitness", source: "Website chat", score: 51, status: "New" },
  { name: "Amara Okafor", company: "Brightpath Legal", source: "Email", score: 89, status: "Booked" },
];
export const conversations: Conversation[] = [
  { name: "Maya Chen", channel: "Website chat", time: "4 min ago", messages: [{ from: "lead", text: "Do you have time for a demo this week?" }, { from: "agent", text: "Yes. Thursday at 10:00 or 14:30 is open. Which suits you?" }, { from: "lead", text: "Thursday at 10, please." }] },
  { name: "Jonas Weber", channel: "Email", time: "38 min ago", messages: [{ from: "lead", text: "What does it cost for a team of eight?" }, { from: "agent", text: "The Growth plan covers your team. How many leads do you get each month?" }] },
  { name: "Priya Nair", channel: "WhatsApp", time: "2 h ago", messages: [{ from: "lead", text: "Can it handle property enquiries at night?" }, { from: "agent", text: "It can reply at any hour and pass qualified buyers to your team." }] },
];
export const appointments: Appointment[] = [
  { id: 1, name: "Maya Chen", when: "Thu 31 Dec, 10:00", topic: "Product demo", confirmed: true },
  { id: 2, name: "Amara Okafor", when: "Mon 4 Jan, 14:30", topic: "Onboarding call", confirmed: false },
  { id: 3, name: "Jonas Weber", when: "Tue 5 Jan, 09:00", topic: "Pricing review", confirmed: false },
];
export const activity = ["Nova captured a lead from Santos Fitness", "Sage booked a demo with Maya Chen", "Atlas qualified Priya Nair", "Echo followed up with 12 prospects"];
