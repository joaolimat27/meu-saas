"use client";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
export default function DashboardPage() {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  const [pixData, setPixData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [list, setList] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [msg, setMsg] = useState("");
  const carregarItens = async () => {
    const res = await fetch("/api/items");
    if (res.ok) setList(await res.json());
  };
  useEffect(() => {
    if (!isPending && !session) router.push("/login");
    if (session) carregarItens();
  }, [session, isPending, router]);
  if (isPending) return <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-white">Carregando...</div>;
  if (!session) return null;
  const currentPlan = (session.user as any).plan || "free";
  const gerarPix = async () => {
    setLoading(true);
    const res = await fetch("/api/checkout/pix", { method: "POST" });
    setPixData(await res.json());
    setLoading(false);
  };
  const confirmarPagamentoTeste = async () => {
    setLoading(true);
    await fetch("/api/webhooks/mercadopago", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ simulate: true }) });
    window.location.reload();
  };
  const criarItem = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("");
    const res = await fetch("/api/items", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title, content }) });
    const data = await res.json();
    if (!res.ok) { setMsg(data.error); return; }
    setTitle(""); setContent(""); carregarItens();
  };
  const apagarItem = async (id: string) => {
    await fetch("/api/items", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    carregarItens();
  };
  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">
      <div className="max-w-4xl mx-auto flex justify-between items-center border-b border-zinc-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold">Painel do Meu SaaS</h1>
          <p className="text-zinc-400">Bem-vindo, {session.user.name} ({session.user.email})</p>
        </div>
        <button onClick={async () => { await authClient.signOut(); router.push("/login"); }} className="bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-lg text-sm">Sair</button>
      </div>
      <div className="max-w-4xl mx-auto mt-8 p-6 bg-zinc-900 rounded-xl border border-zinc-800 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Status da Assinatura</h2>
            <p className="text-zinc-400">Plano atual: <span className={currentPlan === "pro" ? "text-amber-400 font-bold uppercase" : "text-emerald-400 font-medium"}>{currentPlan === "pro" ? "PRO ATIVO (Ilimitado)" : `Gratuito (${list.length}/2 itens usados)`}</span></p>
          </div>
          {currentPlan !== "pro" && <button onClick={gerarPix} disabled={loading} className="bg-emerald-500 hover:bg-emerald-400 text-black font-semibold px-5 py-2.5 rounded-lg">{loading ? "Gerando..." : "Assinar Pro via Pix (R$ 29,90)"}</button>}
        </div>
        {pixData && (
          <div className="mt-4 p-4 bg-zinc-950 rounded-lg border border-zinc-800 space-y-3">
            <p className="text-sm text-zinc-300 font-medium">Copie o código Pix abaixo para pagar:</p>
            {pixData.qr_code_base64 && <img src={`data:image/png;base64,${pixData.qr_code_base64}`} alt="QR Code Pix" className="w-44 h-44 bg-white p-2 rounded" />}
            <input readOnly value={pixData.qr_code || ""} className="w-full p-2.5 text-xs bg-zinc-900 border border-zinc-700 rounded text-zinc-300" />
            <button onClick={confirmarPagamentoTeste} className="bg-amber-500 hover:bg-amber-400 text-black text-sm font-semibold px-4 py-2 rounded">Simular Pagamento Pix Aprovado (Teste)</button>
          </div>
        )}
      </div>
      <div className="max-w-4xl mx-auto mt-8 p-6 bg-zinc-900 rounded-xl border border-zinc-800 space-y-4">
        <h2 className="text-lg font-semibold">Meus Registros / Projetos</h2>
        {msg && <p className="text-amber-400 text-sm bg-amber-950/50 p-3 rounded border border-amber-800">{msg}</p>}
        <form onSubmit={criarItem} className="space-y-3">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Título do registro" required className="w-full p-3 rounded bg-zinc-800 border border-zinc-700" />
          <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Detalhes ou conteúdo..." required rows={3} className="w-full p-3 rounded bg-zinc-800 border border-zinc-700" />
          <button type="submit" className="bg-white text-black font-semibold px-5 py-2.5 rounded-lg hover:bg-zinc-200">Salvar Registro</button>
        </form>
        <div className="space-y-3 pt-4">
          {list.map((item) => (
            <div key={item.id} className="p-4 bg-zinc-950 rounded-lg border border-zinc-800 flex justify-between items-start">
              <div><h3 className="font-semibold">{item.title}</h3><p className="text-sm text-zinc-400 mt-1">{item.content}</p></div>
              <button onClick={() => apagarItem(item.id)} className="text-xs text-red-400 hover:text-red-300">Excluir</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
