# Postiz — conectar o YouTube (Shorts)

Guia para conectar o **YouTube** ao seu Postiz self-hosted e publicar os Reels
(9:16) deste repo como **Shorts**. Pressupõe que o servidor já está de pé (Postiz
rodando, HTTPS, LinkedIn conectado) — se ainda não está, faça antes as Partes 0–1
de [`postiz-self-host.md`](postiz-self-host.md). Aqui cobrimos **só o que muda no
YouTube**: o app OAuth no Google Cloud.

> **A real sobre a dificuldade:** toda rede social usa o mesmo padrão (app OAuth +
> redirect exato + você como "test user"). O YouTube não é mais fácil nem mais
> difícil que o Instagram — só troca o balcão da Meta pelo **Google Cloud
> Console**. O lado da sua aplicação são **2 variáveis** no compose; o "trabalho"
> é ~20–30 min clicando no Google, uma vez só.

> **Instância de referência:** `https://postizis.duckdns.org`. Troque pelo seu
> domínio em todos os lugares onde ele aparecer.

---

## Parte 1 — App OAuth no Google Cloud

### 1.1 Criar o projeto

1. Acesse **`console.cloud.google.com`** e faça login com a conta Google **dona do
   canal do YouTube** que você vai publicar.
2. No seletor de projeto (topo) → **New Project** → dê um nome (ex.: `postiz-publish`)
   → **Create**.
3. Garanta que o novo projeto está **selecionado** antes de seguir.

> **Pode reusar um projeto que você já tem.** Se já houver um projeto na conta —
> inclusive um criado automaticamente pelo Google AI Studio (prefixo
> `gen-lang-client-…`) — dá pra usar o mesmo; é só selecioná-lo e ativar as APIs do
> passo 1.2. Criar um dedicado só deixa a organização mais limpa.

### 1.2 Ativar as 3 APIs do YouTube

Em **APIs & Services → Library**, busque e **Enable** cada uma:

| API | Para quê |
|---|---|
| **YouTube Data API v3** | Publicar / subir os vídeos (obrigatória) |
| **YouTube Analytics API** | Métricas que o Postiz mostra |
| **YouTube Reporting API** | Relatórios agregados |

> A obrigatória pra **publicar** é a **Data API v3**. As outras duas o Postiz pede
> pra preencher os painéis de analytics — ative as três pra não voltar aqui depois.

### 1.3 Configurar o consentimento (Google Auth Platform)

> **UI nova (2025/2026):** o antigo menu "OAuth consent screen" virou a seção
> **Google Auth Platform** — é a área `console.cloud.google.com/auth/overview` (a
> mesma `/auth/...` do link). Ela está dividida em abas: **Branding**, **Audience**,
> **Data Access** e **Clients**. Faça **antes** de criar a credencial.

1. Abra **Google Auth Platform** (menu → *Google Auth Platform*, ou direto em
   `/auth/overview`). Na primeira vez ele pede **Get started**.
2. **Aba Branding** — nome do app, e-mail de suporte e e-mail do desenvolvedor.
3. **Aba Audience** — defina **User type: External**. É aqui também que ficam:
   - **Test users → Add users:** adicione **o e-mail da sua conta Google** (a dona
     do canal).

     > Este é o passo que te **livra da verificação do Google** (o "App Review" do
     > YouTube, que levaria semanas). Em **Testing**, com a sua conta como test
     > user, você publica no **seu próprio canal** sem verificação. É o equivalente
     > exato do "tester" da Meta no fluxo do Instagram.

   - **Publishing status: Testing** — deixe assim (NÃO clique em "Publish app" /
     "Go to production": isso dispararia a verificação que você quer evitar).
4. **Aba Data Access (scopes):** pode deixar como está — o Postiz pede os escopos
   certos na hora do OAuth.

### 1.4 Criar a credencial OAuth (Web application)

Na mesma seção, **aba Clients → Create client** (equivale ao antigo
*Credentials → OAuth client ID*; também acessível em `/auth/clients`):

1. **Application type: Web application.**
2. **Name:** ex.: `postiz-web`.
3. Em **Authorized redirect URIs → Add URI**, cole **EXATAMENTE** (mesmo cuidado
   caractere-por-caractere que trava o Instagram — `https`, domínio, e o path):

   ```
   https://postizis.duckdns.org/integrations/social/youtube
   ```

4. **Create.** O Google mostra o **Client ID** e o **Client Secret** — copie os dois.

---

## Parte 2 — Colocar as chaves no Postiz

No `docker-compose.yml` do VPS (na pasta `~/postiz`), adicione as duas variáveis no
bloco `environment` do serviço `postiz`:

```yaml
YOUTUBE_CLIENT_ID: "seu_client_id"
YOUTUBE_CLIENT_SECRET: "seu_client_secret"
```

E recarregue o container:

```bash
cd ~/postiz
docker compose up -d            # recarrega só o que mudou
```

---

## Parte 3 — Conectar o canal e testar

1. Entre no Postiz (`https://postizis.duckdns.org`).
2. **Settings / Channels → Add channel → YouTube.** O OAuth do Google abre numa
   janela; escolha a conta/canal, autorize as permissões → o canal aparece
   conectado.

   > Se você tiver **Brand Account** (canal separado da conta pessoal), o Google
   > pode pedir que o app seja "confiável" — e a propagação leva algumas horas.
   > Para um canal pessoal comum, conecta na hora.

3. Confirme pela API que o canal apareceu (a key é a mesma do `.env` deste repo,
   `POSTIZ_API_KEY`; a rota correta leva o prefixo **`/api`**):

   ```bash
   set -a; source .env; set +a
   curl -s -H "Authorization: $POSTIZ_API_KEY" \
     "$POSTIZ_API_URL/integrations" | grep -i youtube
   ```

   Deve listar o canal com `identifier: youtube` e um `id`.

---

## Parte 4 — Publicar um Short pelo repo

O `scripts/publish-postiz.mjs` (`npm run publish`) mira o canal pelo `identifier`.
Para o YouTube, use **a variante Reel (9:16)** — é o formato de Short:

```bash
# confere o identifier do canal recém-conectado
npm run publish -- --list

# publica um Short (default --when draft = seguro; não vai ao ar sozinho)
npm run publish -- --channel youtube \
  --media out/pt/storage-page-reel.mp4 \
  --caption-file docs/carrosseis/dia-01-pagina-8kb.md \
  --when draft
```

> **Formato:** mande sempre o `*-reel.mp4` (9:16), **não** o feed 4:5 — Shorts é
> vertical. Os Reels deste repo já renderizam com a **trilha embutida** (regra 10),
> então o Short sai com áudio.

### O que muda no YouTube vs IG/LinkedIn (importante)

- **Título e descrição contam.** O YouTube é busca + sugeridos: o "título" do Short
  e a descrição entram no ranqueamento (no IG quase não importavam). Vale escrever
  um título com a palavra-chave do tema, não só a pergunta-CTA.
- **CTA de comentário rende menos.** O motor do Short é *watch-time/loop*, não
  comentário. O fade-pro-loop que já fazemos continua valendo; o "comenta aí 👇"
  pesa menos aqui.
- **Carrossel/PDF não existe no YouTube.** Lá é só vídeo — a peça irmã de carrossel
  continua sendo só LinkedIn/Instagram.

---

## Checklist final

- [ ] Servidor Postiz já no ar com HTTPS (Partes 0–1 do `postiz-self-host.md`)
- [ ] Projeto criado no Google Cloud Console
- [ ] **3 APIs** ativadas (Data v3, Analytics, Reporting)
- [ ] Google Auth Platform: **Audience** = External + sua conta em **Test users** + status *Testing*
- [ ] Aba **Clients**: credencial **Web application**, redirect `…/integrations/social/youtube`
- [ ] `YOUTUBE_CLIENT_ID` / `YOUTUBE_CLIENT_SECRET` no compose + `docker compose up -d`
- [ ] Canal YouTube conectado no Postiz
- [ ] `GET /api/.../integrations` retornou o canal com `identifier: youtube`
- [ ] Primeiro Short publicado em `--when draft` e revisado no painel

## Troubleshooting

| Sintoma | Causa provável |
|---|---|
| OAuth abre e volta com `Error 400: redirect_uri_mismatch` | O **redirect URI** no Google não bate **exatamente** com o do Postiz (`https`, domínio, path `…/youtube`). É o erro nº 1 — copie e cole, não digite. |
| `Access blocked: app not verified` / "Google hasn't verified this app" | Sua conta **não está em Test users**, ou você clicou em "Publish app" (que exige verificação). Volte o status pra *Testing* e adicione a conta como test user. |
| Canal conecta mas o upload falha | **YouTube Data API v3** não está ativada no projeto selecionado, ou a cota diária da API estourou (uploads consomem bastante cota). |
| Brand Account não conecta / some | Precisa marcar o app como confiável e aguardar propagação (algumas horas). |
| `401` na API do Postiz | API Key errada ou faltou o prefixo `/api` na URL (o `/public/v1` puro redireciona 307 pro `/auth`). |

---

## Próximo passo (neste repo)

Conectado o canal, falta cabear o **metadado de YouTube** no pipeline: hoje o
`publish-postiz.mjs` manda 1 mídia + legenda; pro Short vale um passo que gere
**título + descrição + tags** (a parte de copy que o IG/LinkedIn não exigia). E,
antes de investir em **long-form** (16:9 + narração, ver
`exemplo-talking-head-big-o.md`), rodar uma `deep-research` de estratégia de
YouTube para conteúdo técnico — a estratégia atual cobriu só IG/LinkedIn.
