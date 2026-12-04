"use client";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
export default function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    if (isSignUp) {
      const { error } = await authClient.signUp.email({ email, password, name });
      if (error) { setError(error.message || "Erro ao cadastrar"); setLoading(false); return; }
    } else {
      const { error } = await authClient.signIn.email({ email, password });
      if (error) { setError(error.message || "E-mail ou senha inválidos"); setLoading(false); return; }
    }
    router.push("/dashboard");
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-white p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md bg-zinc-900 p-8 rounded-xl border border-zinc-800 space-y-4">
        <h1 className="text-2xl font-bold">{isSignUp ? "Criar conta" : "Entrar no SaaS"}</h1>
        {error && <p className="text-red-400 text-sm bg-red-950/50 p-3 rounded">{error}</p>}
        {isSignUp && <input type="text" placeholder="Seu nome" value={name} onChange={(e) => setName(e.target.value)} required className="w-full p-3 rounded bg-zinc-800 border border-zinc-700" />}
        <input type="email" placeholder="Seu e-mail" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full p-3 rounded bg-zinc-800 border border-zinc-700" />
        <input type="password" placeholder="Sua senha (mín. 8 caracteres)" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} className="w-full p-3 rounded bg-zinc-800 border border-zinc-700" />
        <button type="submit" disabled={loading} className="w-full bg-white text-black font-semibold p-3 rounded hover:bg-zinc-200 disabled:opacity-50">{loading ? "Aguarde..." : isSignUp ? "Cadastrar" : "Entrar"}</button>
        <button type="button" onClick={() => setIsSignUp(!isSignUp)} className="w-full text-sm text-zinc-400 hover:text-white">{isSignUp ? "Já tem conta? Entrar" : "Não tem conta? Cadastre-se"}</button>
      </form>
    </div>
  );
}
