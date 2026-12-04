import Link from "next/link";
export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col">
      <header className="border-b border-zinc-800 px-6 py-4 flex justify-between items-center max-w-6xl w-full mx-auto">
        <span className="font-bold text-xl tracking-tight">MeuSaaS<span className="text-emerald-400">.pro</span></span>
        <div className="flex gap-4 items-center">
          <Link href="/login" className="text-sm text-zinc-300 hover:text-white">Entrar</Link>
          <Link href="/login" className="bg-emerald-500 hover:bg-emerald-400 text-black text-sm font-semibold px-4 py-2 rounded-lg">Começar Grátis</Link>
        </div>
      </header>
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-20 text-center space-y-8">
        <span className="inline-block text-xs font-medium px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Plataforma Fullstack pronta para produção</span>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-3xl mx-auto">Gerencie seus projetos e clientes em um só lugar</h1>
        <p className="text-zinc-400 max-w-xl mx-auto text-lg">Organize registros, acompanhe entregas e desbloqueie recursos ilimitados com pagamento instantâneo via Pix.</p>
        <div className="flex justify-center gap-4">
          <Link href="/login" className="bg-white text-black font-semibold px-6 py-3 rounded-lg hover:bg-zinc-200">Criar Conta Gratuita</Link>
          <Link href="/dashboard" className="bg-zinc-900 border border-zinc-700 font-semibold px-6 py-3 rounded-lg hover:bg-zinc-800">Acessar Painel</Link>
        </div>
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto pt-12 text-left">
          <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-4">
            <h3 className="text-xl font-bold">Plano Gratuito</h3>
            <p className="text-3xl font-bold">R$ 0 <span className="text-sm font-normal text-zinc-400">/mês</span></p>
            <ul className="text-sm text-zinc-300 space-y-2">
              <li>✓ Até 2 registros salvos na nuvem</li>
              <li>✓ Painel de controle completo</li>
              <li>✓ Autenticação segura</li>
            </ul>
            <Link href="/login" className="block text-center bg-zinc-800 hover:bg-zinc-700 py-2.5 rounded-lg font-medium text-sm">Começar agora</Link>
          </div>
          <div className="p-6 rounded-2xl bg-zinc-900 border-2 border-emerald-500 space-y-4">
            <h3 className="text-xl font-bold text-emerald-400">Plano Pro</h3>
            <p className="text-3xl font-bold">R$ 29,90 <span className="text-sm font-normal text-zinc-400">/único</span></p>
            <ul className="text-sm text-zinc-300 space-y-2">
              <li>✓ Registros e projetos ilimitados</li>
              <li>✓ Liberação automática via Pix</li>
              <li>✓ Suporte prioritário</li>
            </ul>
            <Link href="/login" className="block text-center bg-emerald-500 hover:bg-emerald-400 text-black py-2.5 rounded-lg font-semibold text-sm">Assinar via Pix</Link>
          </div>
        </div>
      </main>
      <footer className="border-t border-zinc-800 py-6 text-center text-xs text-zinc-500">Desenvolvido com Next.js 15, Drizzle ORM, Better Auth e Pix Mercado Pago</footer>
    </div>
  );
}
