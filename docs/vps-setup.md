# Configuração inicial da VPS — base e segurança (AlmaLinux)

Guia passo a passo para preparar uma VPS **AlmaLinux 9** (RHEL-based) recém-comprada,
do primeiro login até o servidor endurecido e pronto para receber a aplicação.
Esta é a camada **antes** do deploy: quando terminar aqui, siga para
[`postiz-self-host.md`](./postiz-self-host.md) para subir os containers.

> **AlmaLinux ≠ Ubuntu.** Aqui o gerenciador de pacotes é `dnf` (não `apt`), o
> firewall é o `firewalld` (não `ufw`), o grupo de administrador é `wheel` (não
> `sudo`), o serviço SSH chama `sshd` (não `ssh`) e existe **SELinux** ligado.
> Se você seguir um tutorial de Ubuntu, vários comandos vão falhar — use este.

> **Seu caso:** `ssh root@187.77.35.128`, login por senha. O objetivo deste
> guia é, ao final, você **nunca mais** logar como `root` por senha — e sim
> com um usuário comum + chave SSH, com firewall e fail2ban ligados.

**Convenções deste guia.** Onde aparecer:
- `187.77.35.128` → o IP da sua VPS (já preenchido).
- `vinicius` → troque pelo nome de usuário que você quiser criar.
- `seudominio.com` → seu domínio/subdomínio, quando houver.

Cada bloco diz **onde** rodar: 💻 = no seu computador local; 🖥️ = dentro da VPS.

---

## Visão geral (a ordem importa)

1. Primeiro login e troca de senha do root
2. Atualizar o sistema
3. Criar um usuário comum com `sudo` (grupo `wheel`)
4. Configurar chave SSH (parar de usar senha)
5. Endurecer o SSH (desligar login de root e senha)
6. Firewall (firewalld)
7. Fail2ban (bloqueia força bruta)
8. Atualizações de segurança automáticas (dnf-automatic)
9. Fuso horário, hostname e swap
10. Docker (para a aplicação)
11. Checklist e manutenção

Faça **na ordem**. O ponto delicado é o passo 5: só desligue a senha do SSH
**depois** de confirmar que a chave funciona (passo 4) — senão você se tranca
para fora.

---

## 1. Primeiro login e troca de senha do root  🖥️

No seu computador local, conecte:

```bash
ssh root@187.77.35.128
```

Aceite a fingerprint (`yes`) e digite a senha que a hospedagem te deu. Já que
essa senha veio por e-mail/painel, troque por uma forte:

```bash
passwd
```

> `passwd` sem argumento troca a senha do usuário atual (root). Digite a nova
> senha duas vezes (não aparece nada na tela ao digitar — é normal).

---

## 2. Atualizar o sistema  🖥️

```bash
dnf upgrade -y
```

- `dnf upgrade -y` — baixa a lista de pacotes e atualiza tudo que está instalado;
  `-y` responde "sim" automaticamente. (No AlmaLinux o `dnf` já atualiza a lista
  sozinho — não existe o passo separado `apt update`.)

Instale também um par de utilitários úteis que talvez não venham na imagem mínima:

```bash
dnf install -y nano curl tar
```

Se o `dnf` avisar que o kernel foi atualizado, reinicie:

```bash
reboot
```

A conexão cai (esperado). Espere ~30s e logue de novo (`ssh root@187.77.35.128`).

---

## 3. Criar um usuário comum com `sudo`  🖥️

Rodar tudo como `root` é arriscado: um comando errado não tem rede de proteção.
Crie um usuário comum que pode "virar root" quando precisar, via `sudo`.

```bash
useradd vinicius
passwd vinicius
```

- `useradd vinicius` — cria o usuário (no RHEL ele **não** é interativo como o
  `adduser` do Ubuntu; já cria a home `/home/vinicius`).
- `passwd vinicius` — define a senha dele (digite duas vezes).

Dê poder de administrador adicionando ao grupo **`wheel`** (no RHEL/AlmaLinux é
o grupo que tem `sudo`, equivalente ao grupo `sudo` do Ubuntu):

```bash
usermod -aG wheel vinicius
```

- `-aG wheel` — **a**diciona (`-a`) ao **g**rupo (`-G`) `wheel` sem remover os
  grupos atuais (esquecer o `-a` apaga os outros grupos!).

Teste, **sem fechar a sessão atual** (se algo der errado, você ainda está logado
como root). Abra **outro terminal** local e entre como o novo usuário:

```bash
ssh vinicius@187.77.35.128
sudo whoami   # deve responder: root
```

- `sudo whoami` — executa `whoami` como root; se devolver `root`, o sudo está OK.

---

## 4. Configurar chave SSH (parar de usar senha)  💻🖥️

Senha pode ser adivinhada por força bruta; chave SSH não. A ideia: você guarda
a **chave privada** no seu micro e instala a **chave pública** na VPS.

### 4.1 Gerar a chave — **no seu computador local** 💻

Verifique primeiro se você já tem uma chave:

```bash
ls ~/.ssh/id_ed25519.pub
```

Se o arquivo existir, pule para o 4.2. Se não existir, gere:

```bash
ssh-keygen -t ed25519 -C "vinicius@vps"
```

- `-t ed25519` — tipo de chave moderno, curto e seguro (melhor que RSA).
- `-C "..."` — só um comentário pra você identificar a chave depois.
- Pode dar Enter no caminho padrão. **Recomendado** definir uma *passphrase*
  (senha que protege a chave no seu disco) — camada extra caso roubem seu micro.

### 4.2 Copiar a chave pública para a VPS — **no seu computador local** 💻

O jeito mais fácil:

```bash
ssh-copy-id vinicius@187.77.35.128
```

- Pede a senha do `vinicius` **uma última vez** e instala sua chave pública em
  `~/.ssh/authorized_keys` na VPS.

> Se `ssh-copy-id` não existir no seu sistema, faça manualmente:
> ```bash
> cat ~/.ssh/id_ed25519.pub | ssh vinicius@187.77.35.128 \
>   "mkdir -p ~/.ssh && chmod 700 ~/.ssh && cat >> ~/.ssh/authorized_keys && chmod 600 ~/.ssh/authorized_keys"
> ```

### 4.3 Confirmar que a chave funciona 💻

```bash
ssh vinicius@187.77.35.128
```

Deve entrar **sem pedir a senha do servidor** (no máximo pede a *passphrase* da
sua chave). **Só avance para o passo 5 depois que isso funcionar.**

---

## 5. Endurecer o SSH (desligar root e senha)  🖥️

Agora que a chave funciona, feche as duas portas mais atacadas: login de root e
login por senha. Edite a config do SSH (como `vinicius`, com `sudo`):

```bash
sudo nano /etc/ssh/sshd_config
```

Encontre (ou adicione, se não existirem) estas linhas e deixe assim:

```
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
```

- `PermitRootLogin no` — ninguém loga direto como root via SSH.
- `PasswordAuthentication no` — só chave é aceita; bots que tentam senha são barrados de cara.
- `PubkeyAuthentication yes` — garante que a autenticação por chave segue ligada.

> No `nano`: edite, depois `Ctrl+O` `Enter` para salvar e `Ctrl+X` para sair.

> **Atenção AlmaLinux:** algumas imagens de VPS trazem um arquivo extra em
> `/etc/ssh/sshd_config.d/` (ex.: `50-cloud-init.conf` ou `01-permitrootlogin.conf`)
> que **sobrescreve** o `sshd_config`. Cheque com `ls /etc/ssh/sshd_config.d/` —
> se houver `PasswordAuthentication yes` lá dentro, edite **esse** arquivo também,
> senão sua mudança não terá efeito.

Aplique reiniciando o serviço SSH (no AlmaLinux o serviço chama **`sshd`**):

```bash
sudo systemctl restart sshd
```

**Teste crítico (não feche a sessão atual ainda!):** abra **outro** terminal e:

```bash
ssh vinicius@187.77.35.128   # deve entrar pela chave
ssh root@187.77.35.128       # deve ser RECUSADO agora
```

Se o login do `vinicius` funcionar, está tudo certo — pode fechar a sessão antiga.

---

## 6. Firewall (firewalld)  🖥️

O AlmaLinux já vem com **firewalld** (não use `ufw` aqui). Confira que está ativo:

```bash
sudo systemctl enable --now firewalld
sudo firewall-cmd --state    # deve responder: running
```

O firewalld trabalha por **serviços/portas**. Libere SSH, HTTP e HTTPS:

```bash
sudo firewall-cmd --permanent --add-service=ssh     # porta 22
sudo firewall-cmd --permanent --add-service=http    # porta 80  — necessária p/ o SSL
sudo firewall-cmd --permanent --add-service=https   # porta 443 — o site da aplicação
sudo firewall-cmd --reload                          # aplica as regras
```

- `--permanent` — grava a regra para sobreviver a reboot (sem isso, some no próximo boot).
- `--reload` — recarrega para as regras `--permanent` entrarem em vigor agora.

Confira o que está aberto:

```bash
sudo firewall-cmd --list-all
```

> A porta 22 (`ssh`) já costuma vir liberada por padrão na zona pública — mas
> rodar o `--add-service=ssh` acima garante e não faz mal. A porta interna da
> aplicação (`4007` no Postiz) fica **atrás do proxy Caddy** — **não** abra ela.

---

## 7. Fail2ban (bloqueia força bruta)  🖥️

Mesmo com senha desligada, bots vão martelar o SSH. O fail2ban detecta tentativas
repetidas e bane o IP temporariamente. No AlmaLinux ele vem do repositório
**EPEL**, que você instala primeiro:

```bash
sudo dnf install -y epel-release
sudo dnf install -y fail2ban
```

- `epel-release` — habilita o EPEL (Extra Packages for Enterprise Linux), de onde
  vem o `fail2ban` (não está nos repositórios base do AlmaLinux).

Crie uma configuração local (nunca edite o `.conf` original — ele é sobrescrito em updates):

```bash
sudo nano /etc/fail2ban/jail.local
```

Cole:

```ini
[sshd]
enabled = true
maxretry = 4
bantime = 1h
findtime = 10m
backend = systemd
```

- `maxretry = 4` — 4 falhas...
- `findtime = 10m` — ...dentro de 10 minutos...
- `bantime = 1h` — ...resulta em 1 hora de banimento do IP.
- `backend = systemd` — no AlmaLinux os logs do SSH ficam no journald (não em
  `/var/log/auth.log`); esta linha faz o fail2ban ler a fonte certa.

Ative:

```bash
sudo systemctl enable --now fail2ban
sudo fail2ban-client status sshd   # mostra IPs banidos e tentativas
```

- `enable --now` — liga agora **e** marca para iniciar junto com o servidor.

---

## 8. Atualizações de segurança automáticas (dnf-automatic)  🖥️

Para o servidor aplicar patches de segurança sozinho:

```bash
sudo dnf install -y dnf-automatic
```

Edite o comportamento para aplicar **só atualizações de segurança**:

```bash
sudo nano /etc/dnf/automatic.conf
```

Ajuste estas duas chaves:

```ini
upgrade_type = security
apply_updates = yes
```

- `upgrade_type = security` — instala apenas correções de segurança (não mexe em tudo).
- `apply_updates = yes` — aplica de verdade (em vez de só baixar/avisar).

Ligue o timer que roda isso periodicamente:

```bash
sudo systemctl enable --now dnf-automatic.timer
sudo systemctl list-timers dnf-automatic.timer   # confira que está agendado
```

> Isso cuida só dos **patches do sistema**. As imagens Docker da aplicação você
> atualiza à mão (`docker compose pull && docker compose up -d`).

---

## 9. Fuso horário, hostname e swap  🖥️

### Fuso horário

```bash
sudo timedatectl set-timezone America/Sao_Paulo
timedatectl     # confira a hora
```

> Importante para o Postiz: o **cron de agendamento** usa o relógio do servidor.
> Se o fuso estiver errado, os posts saem na hora errada.

### Hostname (nome do servidor — opcional)

```bash
sudo hostnamectl set-hostname vps-apps
```

### Swap (memória de emergência)  — **faça se a RAM for ≤ 4 GB**

Postgres + Redis + Temporal + app podem encostar no teto de RAM; um arquivo de
swap evita que o sistema mate processos (OOM) sob pico. Crie 2 GB:

```bash
sudo fallocate -l 2G /swapfile     # cria um arquivo de 2 GB
sudo chmod 600 /swapfile           # só o root pode ler/escrever
sudo mkswap /swapfile              # formata como swap
sudo swapon /swapfile              # ativa agora
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab   # torna permanente (reativa no boot)
free -h                            # confira: a linha "Swap" deve mostrar 2 Gi
```

---

## 10. Docker (para a aplicação)  🖥️

A aplicação roda em containers. O script `get.docker.com` **não** suporta
AlmaLinux (erro `Unsupported distribution 'almalinux'`) — instale pelo
repositório oficial do Docker, usando o repo do **CentOS** (100% compatível com
AlmaLinux; é o método oficial pra RHEL/CentOS/AlmaLinux):

```bash
# 1. plugin que permite adicionar repositórios
sudo dnf install -y dnf-plugins-core

# 2. adiciona o repositório oficial do Docker (o do CentOS serve pro AlmaLinux)
sudo dnf config-manager --add-repo https://download.docker.com/linux/centos/docker-ce.repo

# 3. instala engine + cli + runtime + compose
sudo dnf install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

> Se aparecer pergunta pra importar a **GPG key** do repositório, responda `y` —
> é a assinatura do Docker, esperado.

Ligue o serviço e marque para iniciar no boot (no RHEL ele **não** inicia sozinho
após instalar):

```bash
sudo systemctl enable --now docker
```

Permita rodar `docker` sem `sudo` (mais cômodo e seguro que usar root):

```bash
sudo usermod -aG docker vinicius
```

- Adiciona seu usuário ao grupo `docker`. **Saia e logue de novo** (`exit` e
  `ssh` de novo) para o grupo passar a valer.

Confira:

```bash
docker --version && docker compose version
docker run --rm hello-world   # baixa e roda um container de teste; deve imprimir "Hello from Docker!"
```

A partir daqui, siga **[`postiz-self-host.md`](./postiz-self-host.md)** — ele
cobre o `docker-compose.yml`, o reverse proxy Caddy (HTTPS automático) e a
conexão das contas. **Não** instale Postgres/Redis no host; eles vêm nos containers.

> **SELinux (AlmaLinux):** vem em modo *enforcing*. Para os containers do Postiz
> com volumes locais isso costuma funcionar liso. Se algum container reclamar de
> permissão negada ao gravar num volume, o ajuste usual é montar com a flag `:Z`
> no compose (ex.: `- postiz-uploads:/uploads/:Z`) — o Docker reetiqueta o volume
> para o SELinux. **Não desligue o SELinux**; só ajuste se precisar.

---

## 11. Checklist final

- [ ] Senha do root trocada
- [ ] Sistema atualizado (`dnf upgrade`)
- [ ] Usuário `vinicius` criado e no grupo `wheel`
- [ ] Chave SSH instalada e login por chave testado
- [ ] `PermitRootLogin no` + `PasswordAuthentication no` aplicados e testados
- [ ] firewalld ligado, só ssh/http/https abertos
- [ ] Fail2ban ativo (`fail2ban-client status sshd`)
- [ ] `dnf-automatic.timer` habilitado
- [ ] Fuso `America/Sao_Paulo` + swap (se RAM ≤ 4 GB)
- [ ] Docker instalado e iniciado, usuário no grupo `docker`
- [ ] DNS `seudominio.com` → `187.77.35.128` (quando tiver domínio)

---

## Manutenção rotineira

```bash
# Atualizar o sistema (de tempos em tempos)
sudo dnf upgrade -y

# Ver quem tentou invadir e está banido
sudo fail2ban-client status sshd

# Espaço em disco e memória (vídeos enchem disco rápido)
df -h
free -h

# Atualizar a aplicação (dentro da pasta do compose)
cd ~/postiz && docker compose pull && docker compose up -d

# Ver os containers rodando e logs
docker ps
docker compose logs -f postiz
```

---

## Se algo der errado

| Sintoma | Causa provável / solução |
|---|---|
| Me tranquei para fora (não logo mais) | Use o **console web/VNC** do painel da hospedagem — ele entra sem SSH. Aí reverta a config (`PasswordAuthentication yes` + `systemctl restart sshd`) ou conserte a chave. |
| Mudei o `sshd_config` mas não fez efeito | Há um arquivo em `/etc/ssh/sshd_config.d/` sobrescrevendo. Edite-o também. |
| `ssh: connect ... Connection refused` | Serviço SSH caído ou porta fechada. Pelo console web: `sudo systemctl status sshd` e `sudo firewall-cmd --list-all`. |
| `Permission denied (publickey)` | A chave pública não chegou no `~/.ssh/authorized_keys` do usuário certo, ou permissões erradas (`~/.ssh` = 700, `authorized_keys` = 600). |
| Fui banido pelo meu próprio fail2ban | Pelo console web: `sudo fail2ban-client set sshd unbanip SEU_IP`. |
| Container não grava em volume (Permission denied) | SELinux — monte o volume com `:Z` no compose (ver nota no passo 10). |
| Site não emite certificado SSL | Porta 80 fechada no firewalld, ou DNS ainda não propagou. |
```

