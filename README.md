# Agente ACTivamente — deploy com Vercel + Supabase + GitHub

## Estrutura do projeto

```
/api/chat.js        -> função serverless que fala com a API da Anthropic (chave fica em segredo aqui)
/public/index.html  -> o site (interface do agente)
/supabase-schema.sql -> tabelas do banco (perfis e feedback)
/package.json
/.env.example
```

## Passo 1 — Criar o projeto no Supabase

1. Entre em https://supabase.com e crie um novo projeto.
2. Vá em **SQL Editor > New query**, cole o conteúdo do arquivo `supabase-schema.sql` e rode.
3. Vá em **Project Settings > API** e copie:
   - **Project URL**
   - **anon public key**
4. Abra `public/index.html`, procure por:
   ```js
   const SUPABASE_URL = 'COLE_AQUI_A_URL_DO_SEU_PROJETO_SUPABASE';
   const SUPABASE_ANON_KEY = 'COLE_AQUI_A_ANON_KEY_DO_SEU_PROJETO_SUPABASE';
   ```
   e substitua pelos valores copiados.

## Passo 2 — Pegar a chave da API da Anthropic

1. Entre em https://console.anthropic.com, crie/acesse sua conta.
2. Vá em **API Keys** e gere uma chave nova.
3. Configure uma forma de pagamento (é cobrado por uso, não tem plano grátis ilimitado).
4. Guarde essa chave — ela NUNCA vai dentro do código, só como variável de ambiente (próximo passo).

## Passo 3 — Subir pro GitHub

1. Crie um repositório novo no GitHub (pode ser privado).
2. Suba todos os arquivos dessa pasta pra esse repositório.

## Passo 4 — Importar na Vercel

1. Entre em https://vercel.com, clique em **Add New > Project**.
2. Selecione o repositório do GitHub que você acabou de criar.
3. Antes de clicar em Deploy, vá em **Environment Variables** e adicione:
   - Nome: `ANTHROPIC_API_KEY`
   - Valor: a chave que você gerou no Passo 2
4. Clique em **Deploy**.

Depois do deploy, a Vercel vai te dar uma URL tipo `agente-activamente.vercel.app` — já funcionando.

## Passo 5 — Colocar no domínio buzinadigital.com.br

1. No painel da Vercel, vá em **Settings > Domains** do projeto.
2. Adicione um subdomínio, por exemplo `activamente.buzinadigital.com.br` (ou o caminho que preferir).
3. A Vercel vai te dar um registro DNS (CNAME) pra criar no painel onde o domínio buzinadigital.com.br está registrado.
4. Depois de propagar o DNS (pode levar de minutos a algumas horas), o link já fica valendo pros 4 psicólogos.

## Testando localmente antes de subir (opcional)

Se tiver o Node instalado e a CLI da Vercel (`npm i -g vercel`):

```
cp .env.example .env.local
# edite .env.local com sua chave de verdade
vercel dev
```

## Observação sobre segurança

As tabelas do Supabase estão com política aberta (qualquer um com a URL e a anon key consegue ler/escrever). Isso é aceitável pra uma ferramenta interna usada só pelos 4 psicólogos via link, mas se um dia quiser travar mais, dá pra adicionar login (Supabase Auth) e restringir as políticas por usuário — me avisa se quiser isso no futuro.

## Trocar o modelo usado

Em `api/chat.js`, a linha `model: 'claude-sonnet-5'` define qual modelo da Anthropic é usado. Pode trocar por outro modelo disponível na sua conta se quiser.
