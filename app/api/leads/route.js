import { NextResponse } from "next/server";

let leads: any[] = []; // ⚠️ temporal (memoria)

export async function POST(req: Request) {
  const body = await req.json();

  const newLead = {
    ...body,
    createdAt: new Date(),
  };

  leads.push(newLead);

  console.log("NEW LEAD:", newLead);

  return NextResponse.json({ success: true });
}

export async function GET() {
  return NextResponse.json(leads);
}