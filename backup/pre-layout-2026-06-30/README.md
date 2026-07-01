# Backup do layout anterior — Colégio Galileu

Cópia de segurança criada em **30/06/2026**, antes da mudança de layout do site.

## Commit de referência

O estado do repositório no momento do backup está em `GIT_COMMIT.txt`  
(`23f9b80` — animações, atalhos na home, fundo nas mensagens da IA).

## O que está incluído

| Item | Descrição |
|------|-----------|
| `index.html` | Hub principal do site |
| `animations.css` | Sistema de animações |
| `index2.html` … `index4.html` | Versões antigas do hub |
| `resumoportuguesantigo.html` | Resumo legado |
| `content/` | Páginas de matérias + shell CSS/JS |
| `img/` | Imagens e ícones |
| `api/chat.js` | Proxy/API do chat |
| `config.js` | Chaves locais (se existia na máquina) |

## Como restaurar um arquivo

1. Copie o arquivo desejado desta pasta de volta para a raiz do projeto `cgalileu/`.
2. Exemplo (PowerShell):

```powershell
Copy-Item "backup\pre-layout-2026-06-30\index.html" "index.html" -Force
```

## Restaurar tudo pelo Git (alternativa)

Se este backup e o remoto estiverem alinhados:

```powershell
git checkout 23f9b80 -- index.html animations.css content/
```

Ou volte o repositório inteiro a esse commit (cuidado: descarta alterações não commitadas):

```powershell
git stash push -u -m "antes de restaurar layout"
git checkout 23f9b80
```

## Observação

Mantenha esta pasta intacta enquanto testar o novo layout. Você pode comparar arquivos lado a lado ou copiar trechos específicos (CSS, seções HTML, etc.).
