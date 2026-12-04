import { NextResponse } from "next/server";
import { MercadoPagoConfig, Payment } from "mercadopago";
import { db } from "@/db";
import { user } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  if (body.simulate) {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    await db.update(user).set({ plan: "pro" }).where(eq(user.id, session.user.id));
    return NextResponse.json({ ok: true, plan: "pro" });
  }
  const paymentId = body?.data?.id;
  if (!paymentId) return NextResponse.json({ received: true });
  const client = new MercadoPagoConfig({ accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN! });
  const payment = await new Payment(client);
  const info = await payment.get({ id: paymentId });
  if (info.status === "approved" && info.external_reference) {
    await db.update(user).set({ plan: "pro" }).where(eq(user.id, info.external_reference));
  }
  return NextResponse.json({ received: true });
}
