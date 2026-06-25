# Postiz self-host — tutorial de configuração

Guia para subir o **Postiz** no seu próprio servidor e conectar **Instagram** e
**LinkedIn**, partindo de uma **conta pessoal** (sem Business / sem Página do
Facebook hoje). Ao final você terá uma API key pública para automatizar a
publicação dos vídeos/carrosséis deste repo.

> **Por que self-host:** custo só do servidor (~US$5–10/mês), controle total,
> mesma API pública do cloud. O preço é você registrar seus próprios apps OAuth
> (Meta e LinkedIn) — coberto nas Partes 2 e 3.

## Arquitetura (o que roda no servidor)

A stack do Postiz é toda em containers Docker:

| Serviço | Imagem | Papel |
|---|---|---|
| `postiz` | `ghcr.io/gitroomhq/postiz-app:latest` | App + API + worker (cron de agendamento) |
| `postiz-postgres` | `postgres:17-alpine` | Banco |
| `postiz-redis` | `redis:7.2` | Fila / cache |
| `temporal` | (incluso no compose oficial) | Orquestra os jobs de publicação |

> **Atenção (self-host):** o agendamento só dispara com o servidor **ligado
> 24/7** (`RUN_CRON=true`). Diferente do cloud, se o VPS cair na hora marcada, o
> post não sai.

---

## Parte 0 — Pré-requisitos do servidor (o que instalar)

### Máquina

- **VPS** (Hetzner, DigitalOcean, Contabo, Oracle Free Tier…) com **Ubuntu 22.04+**.
- **Mínimo:** 2 vCPU / **4 GB RAM** / 20 GB disco. (Postgres + Redis + Temporal +
  app já comem ~2–3 GB; vídeos ocupam disco — folgue pra 40 GB se for guardar muito.)
- **Um domínio** (ou subdomínio) apontando pro IP do VPS, ex.: `postiz.seudominio.com`.
  **HTTPS é obrigatório** para o OAuth funcionar — `localhost` só serve pra teste.

### Software a instalar no VPS

```bash
# 1. Docker + Docker Compose (script oficial)
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER   # relogue depois disso

# 2. Verifique
docker --version && docker compose version
```

Só isso. Postgres, Redis e Temporal vêm nos containers — **não** instale no host.

### DNS

No painel do seu domínio, crie um registro **A**:

```
postiz.seudominio.com   A   <IP_DO_SEU_VPS>
```

Espere propagar (`ping postiz.seudominio.com` deve responder o IP do VPS).

---

## Parte 1 — Subir o Postiz

### 1.1 `docker-compose.yml`

Crie uma pasta (`~/postiz`) e dentro dela este arquivo. Troque
`postiz.seudominio.com`, as senhas e o `JWT_SECRET`.

```yaml
services:
  postiz:
    image: ghcr.io/gitroomhq/postiz-app:latest
    container_name: postiz
    restart: always
    environment:
      # URLs — TODAS com https e o seu domínio
      MAIN_URL: "https://postiz.seudominio.com"
      FRONTEND_URL: "https://postiz.seudominio.com"
      NEXT_PUBLIC_BACKEND_URL: "https://postiz.seudominio.com/api"
      BACKEND_INTERNAL_URL: "http://localhost:3000"

      # Segredo — gere com: openssl rand -hex 32
      JWT_SECRET: "TROQUE_POR_UMA_STRING_ALEATORIA_LONGA"

      # Banco e fila (apontam pros serviços abaixo)
      DATABASE_URL: "postgresql://postiz-user:TROQUE_SENHA@postiz-postgres:5432/postiz-db"
      REDIS_URL: "redis://postiz-redis:6379"
      TEMPORAL_ADDRESS: "temporal:7233"

      # Armazenamento local (uploads de mídia)
      STORAGE_PROVIDER: "local"
      UPLOAD_DIRECTORY: "/uploads"
      NEXT_PUBLIC_UPLOAD_DIRECTORY: "/uploads"

      IS_GENERAL: "true"
      RUN_CRON: "true"
      # Deixe false pra criar sua conta no 1º acesso; mude pra true depois.
      DISABLE_REGISTRATION: "false"

      # >>> CHAVES DOS PROVIDERS (preenchidas nas Partes 2 e 3) <<<
      # INSTAGRAM_APP_ID: ""
      # INSTAGRAM_APP_SECRET: ""
      # LINKEDIN_CLIENT_ID: ""
      # LINKEDIN_CLIENT_SECRET: ""
    volumes:
      - postiz-config:/config/
      - postiz-uploads:/uploads/
    ports:
      - "4007:5000"
    depends_on:
      - postiz-postgres
      - postiz-redis

  postiz-postgres:
    image: postgres:17-alpine
    container_name: postiz-postgres
    restart: always
    environment:
      POSTGRES_USER: "postiz-user"
      POSTGRES_PASSWORD: "TROQUE_SENHA"
      POSTGRES_DB: "postiz-db"
    volumes:
      - postgres-volume:/var/lib/postgresql/data

  postiz-redis:
    image: redis:7.2
    container_name: postiz-redis
    restart: always
    volumes:
      - postiz-redis-data:/data

volumes:
  postiz-config:
  postiz-uploads:
  postgres-volume:
  postiz-redis-data:
```

> O compose oficial mais completo (com o serviço `temporal`) fica em
> `github.com/gitroomhq/postiz-docker-compose` — **puxe sempre de lá** pra pegar a
> versão atual em vez de copiar um snapshot. Use o trecho acima como referência
> das variáveis.

### 1.2 HTTPS — reverse proxy com Caddy (automático)

O jeito mais simples de ter SSL é o **Caddy** (gera certificado Let's Encrypt
sozinho). Crie `~/caddy/Caddyfile`:

```
postiz.seudominio.com {
    reverse_proxy localhost:4007
}
```

E rode o Caddy:

```bash
docker run -d --name caddy --restart always --network host \
  -v ~/caddy/Caddyfile:/etc/caddy/Caddyfile \
  -v caddy-data:/data \
  caddy:2
```

> Abra as portas **80** e **443** no firewall do VPS (o Caddy precisa da 80 pra
> emitir o certificado).

### 1.3 Subir

```bash
cd ~/postiz
docker compose up -d
docker compose logs -f postiz   # acompanhe até estabilizar
```

Acesse `https://postiz.seudominio.com`, **crie sua conta** (primeiro usuário).
Depois, se quiser fechar o cadastro: mude `DISABLE_REGISTRATION` pra `true` e
`docker compose up -d` de novo.

---

## Parte 2 — Instagram (a partir de conta pessoal)

Você não tem Business nem Página do Facebook → vamos pelo caminho **Standalone**
(Instagram API com login direto), que **dispensa Página do Facebook**.

### 2.1 Converter sua conta para Profissional (grátis, no app)

No app do Instagram:

1. **Configurações → Conta → Mudar para conta profissional.**
2. Escolha **Criador** (ou Empresa) — ambos servem; Criador é o mais natural pra
   perfil técnico/pessoal.
3. Pode pular vínculo com Página do Facebook quando perguntar — o método
   Standalone não exige.

> Isso converte sua conta pessoal numa conta **profissional** mantendo o mesmo
> @, seguidores e conteúdo. É reversível.

### 2.2 Criar o app na Meta

1. Acesse **developers.facebook.com** → faça login com seu Facebook → aceite os
   termos de desenvolvedor.
2. **My Apps → Create App.** No caso de uso, escolha algo como **"Other"** e tipo
   **Business** (ou siga o fluxo que ofereça o produto **Instagram**).
3. No painel do app, adicione o produto **Instagram → API setup with Instagram
   login** (o fluxo "Instagram API with Instagram Login").
4. Em **Business login settings / OAuth**, cadastre o **Redirect URI** EXATO:

   ```
   https://postiz.seudominio.com/integrations/social/instagram-standalone
   ```

5. Copie o **Instagram App ID** e o **Instagram App Secret**.

### 2.3 Liberar publicação sem App Review (Development Mode)

Como você só vai postar **na sua própria conta**, não precisa do App Review
(que levaria semanas). Basta usar o app em **Development Mode** com a sua conta
como testadora:

1. No app Meta → **App roles / Roles → adicione sua conta Instagram como tester**
   (Instagram tester) ou como Admin/Developer.
2. **Aceite o convite** dentro do Instagram (Configurações → Apps e sites →
   convites de testador) ou na central de convites da Meta.
3. Garanta que a permissão de **publicação de conteúdo do Instagram**
   (`instagram_business_content_publish` / equivalente do fluxo Standalone) está
   listada no app — em Dev Mode ela funciona pra contas com papel no app.

### 2.4 Colocar as chaves no Postiz

No `docker-compose.yml`, descomente e preencha:

```yaml
INSTAGRAM_APP_ID: "seu_instagram_app_id"
INSTAGRAM_APP_SECRET: "seu_instagram_app_secret"
```

`docker compose up -d` pra recarregar.

> **Alternativa (Facebook Business):** se um dia você criar uma Página do
> Facebook e ligar o IG a ela, dá pra usar o método com Página, que usa
> `FACEBOOK_APP_ID` / `FACEBOOK_APP_SECRET` e o redirect
> `…/integrations/social/instagram`. Mais permissões, mais burocracia — **não é
> necessário pro seu caso agora.**

---

## Parte 3 — LinkedIn (conta pessoal)

### 3.1 Criar o app

1. Acesse **linkedin.com/developers/apps → Create app.**
2. O LinkedIn exige vincular o app a uma **Página de empresa**. Se você não tem,
   crie uma Página simples (grátis, leva 2 min) — pode ser uma página do seu
   nome/projeto. Ela serve só pra "dona" do app; você publica no seu **perfil
   pessoal**.
3. Preencha nome, logo, e aceite os termos.

### 3.2 Products e permissões

Na aba **Products** do app, solicite:

- **"Share on LinkedIn"** (postar no perfil) — costuma ser aprovado na hora.
- **"Sign In with LinkedIn using OpenID Connect"** (login/identidade).
- Se a doc do Postiz pedir refresh de token, solicite também o produto de
  **permissões de API de anúncios** (necessário só pro *refresh* automático do
  token). Pode exigir formulário; aprovação varia de minutos a alguns dias.

### 3.3 Redirect URI

Na aba **Auth → OAuth 2.0 settings**, adicione o **Authorized redirect URL**
EXATO:

```
https://postiz.seudominio.com/integrations/social/linkedin
```

> Para postar numa **Página** (em vez do perfil pessoal), o redirect troca pra
> `…/integrations/social/linkedin-page`.

### 3.4 Colocar as chaves no Postiz

Pegue o **Client ID** e o **Client Secret** na aba **Auth** e preencha no compose:

```yaml
LINKEDIN_CLIENT_ID: "seu_client_id"
LINKEDIN_CLIENT_SECRET: "seu_client_secret"
```

`docker compose up -d`.

---

## Parte 4 — Conectar as contas e pegar a API key

1. Entre no Postiz (`https://postiz.seudominio.com`).
2. **Settings / Channels → Add channel** → escolha **Instagram** e **LinkedIn** →
   o OAuth abre, você autoriza, e o canal aparece conectado.
3. **Settings → Public API → copie a API Key.** É ela que vai no `.env` deste repo
   (`POSTIZ_API_KEY`) para o script de publicação.
4. Teste rápido (no seu micro, com a key):

   ```bash
   curl -H "Authorization: SUA_API_KEY" \
     https://postiz.seudominio.com/public/v1/integrations
   ```

   Deve listar os canais conectados com seus `id` — é o que o script de
   publicação usa pra mirar cada rede.

---

## Checklist final

- [ ] VPS Ubuntu + Docker instalados
- [ ] DNS `postiz.seudominio.com` → IP do VPS
- [ ] Caddy servindo HTTPS (portas 80/443 abertas)
- [ ] `docker compose up -d` → conta criada no Postiz
- [ ] Instagram convertido para **Profissional**
- [ ] App Meta criado, redirect `…/instagram-standalone`, conta adicionada como tester
- [ ] `INSTAGRAM_APP_ID` / `INSTAGRAM_APP_SECRET` no compose
- [ ] App LinkedIn criado, products solicitados, redirect `…/linkedin`
- [ ] `LINKEDIN_CLIENT_ID` / `LINKEDIN_CLIENT_SECRET` no compose
- [ ] Canais IG + LinkedIn conectados no Postiz
- [ ] API Key copiada → `POSTIZ_API_KEY` no `.env` do repo
- [ ] `GET /public/v1/integrations` retornou os canais

## Troubleshooting

| Sintoma | Causa provável |
|---|---|
| Tela de erro `Application error: a client-side exception` / `Server Components render` (digest) e o log mostra `fetch failed` → `ECONNREFUSED <ip>:3000` | `BACKEND_INTERNAL_URL` aponta pro **domínio/IP público** (ex.: `https://seu.dominio:3000`) em vez do backend interno. Frontend e backend rodam no **mesmo container** → tem que ser `http://localhost:3000` (a porta 3000 não é exposta pra fora). O backend (`pm2 list`) pode estar `online` que o sintoma persiste — o erro é do frontend no SSR. Corrija no compose e `docker compose up -d --force-recreate postiz`. |
| OAuth abre e volta com erro / tela branca | **Redirect URI** não bate **exatamente** com o cadastrado (https, domínio, path). É o erro nº 1. |
| Certificado inválido no domínio | Porta 80 fechada no firewall — o Caddy não consegue emitir o Let's Encrypt. |
| IG conecta mas não publica | Conta não está como **Profissional**, ou não aceitou o convite de tester, ou falta a permissão de content publish. |
| Post agendado não sai | Servidor estava desligado na hora, ou `RUN_CRON` != `true`. |
| `401` na API | API Key errada ou header `Authorization` ausente. |

---

## Próximo passo (neste repo)

Com a API Key em mãos, o script `scripts/publish-postiz.mjs` (a criar) vai:
`GET /public/v1/integrations` (descobrir ids) → `POST /public/v1/upload` (subir o
MP4/PNGs de `out/`) → `POST /public/v1/posts` (agendar com legenda do
`docs/carrosseis/dia-NN-*.md`). Mapa `locale → canal` num JSON versionável.
