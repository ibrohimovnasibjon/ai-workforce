"use client";
import { useState } from "react";
import { Button, Card, Title } from "../../../components/ui";
import { appointments } from "../../../lib/data";
export default function Appointments() {
  const [list, setList] = useState(appointments);
  return <><Title text="Appointments" sub="Upcoming meetings. No invitations are sent in this demo." /><div className="space-y-3">{list.map(a => <Card key={a.id}><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="font-semibold">{a.when}</p><p className="text-sm text-mute">{a.topic} with {a.name}</p></div>{a.confirmed ? <span className="text-sm text-mint">Confirmed</span> : <Button onClick={() => setList(list.map(x => x.id === a.id ? { ...x, confirmed: true } : x))}>Confirm</Button>}</div></Card>)}</div></>;
}
