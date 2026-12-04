# MeuSaaS.pro

Aplicação Fullstack SaaS desenvolvida com **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Drizzle ORM**, **Better Auth** e integração de pagamentos via **Pix (Mercado Pago)**.

## Funcionalidades
- Autenticação completa com e-mail/senha e controle de sessão
- Controle de planos (`Free` com limite de 2 registros vs `Pro` ilimitado)
- Checkout Pix com geração de QR Code e Webhook de aprovação automática
- CRUD completo protegido por usuário autenticado

## Como executar localmente
```bash
pnpm install
pnpm drizzle-kit push
pnpm dev
```
