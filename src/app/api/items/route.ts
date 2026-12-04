import { NextResponse } from "next/server";
import { db } from "@/db";
import { items } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  const list = await db.select().from(items).where(eq(items.userId, session.user.id));
  return NextResponse.json(list);
}
export async function POST(req: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  const plan = (session.user as any).plan || "free";
  const existing = await db.select().from(items).where(eq(items.userId, session.user.id));
  if (plan === "free" && existing.length >= 2) {
    return NextResponse.json({ error: "Limite de 2 registros atingido no plano Gratuito. Faça upgrade para o Pro!" }, { status: 403 });
  }
  const { title, content } = await req.json();
  const id = crypto.randomUUID();
  await db.insert(items).values({ id, userId: session.user.id, title, content });
  return NextResponse.json({ id, title, content });
}
export async function DELETE(req: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  const { id } = await req.json();
  await db.delete(items).where(and(eq(items.id, id), eq(items.userId, session.user.id)));
  return NextResponse.json({ ok: true });
}
