import { NextResponse } from "next/server";
import { MercadoPagoConfig, Payment } from "mercadopago";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
export async function POST() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  const token = process.env.MERCADOPAGO_ACCESS_TOKEN;
  if (!token || token.includes("COLE_SEU_TOKEN")) {
    return NextResponse.json({ mock: true, qr_code: "00020126580014br.gov.bcb.pix0136teste-pix-meu-saas-pro-2990520400005303986540529.905802BR5910MEU SAAS6009FORTALEZA62070503***6304ABCD", payment_id: "simulado_123" });
  }
  const client = new MercadoPagoConfig({ accessToken: token });
  const payment = new Payment(client);
  const res = await payment.create({ body: { transaction_amount: 29.9, description: "Assinatura Plano Pro - Meu SaaS", payment_method_id: "pix", payer: { email: session.user.email, first_name: session.user.name }, external_reference: session.user.id } });
  return NextResponse.json({ payment_id: res.id, qr_code: res.point_of_interaction?.transaction_data?.qr_code, qr_code_base64: res.point_of_interaction?.transaction_data?.qr_code_base64 });
}
