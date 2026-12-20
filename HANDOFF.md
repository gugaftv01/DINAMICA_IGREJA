# HANDOFF: Dinâmica Igreja (07/12/2026)

## 1. Objetivo
- Um site de uma página só com 7 dinâmicas bíblicas para a igreja IASD Primavera. Ele é usado no culto, num computador ligado a um projetor com a tela estendida: o operador clica na tela 1 e o "telão" (monitor 2) mostra tudo para a igreja ao vivo.
- **Está pronto quando:** cada dinâmica funciona no celular e no computador, e tudo o que se marca ou pontua aparece no monitor 2 na hora. O site no ar é https://gugaftv01.github.io/DINAMICA_IGREJA/

## 2. Estado atual
**Tudo o que foi pedido está feito, testado e publicado.** O commit `f410095` está no `main` e no ramo `claude/dinamicas-igreja`, que estão iguais.

A página inteira é o arquivo `index.html`: HTML, CSS e JS num arquivo só, sem build e sem dependências, só a fonte do Google Fonts.

- **Tela inicial:** logo em SVG inline (Bíblia aberta com fita vermelha e raios dourados) com o título "DINÂMICA IGREJA", o botão "Projetar no monitor 2" e 7 cartões.
- **As dinâmicas e seus endereços:**

  | Dinâmica | Endereço |
  |---|---|
  | 1 Livros da Bíblia (66) | `#livros` |
  | 2 Pragas do Egito (10) | `#pragas` |
  | 3 12 Discípulos (na ordem do chamado: André, João, Pedro, Filipe, Bartolomeu/Natanael, Tiago de Zebedeu, Mateus/Levi, Tomé, Tiago de Alfeu, Simão Zelote, Tadeu, Judas Iscariotes; a troca de ordem limpou uma vez as marcações antigas, chave `din-disc-ordem2`) | `#discipulos` |
  | 4 10 Mandamentos | `#mandamentos` |
  | 5 Quem sou eu? (21 personagens, 4 dicas cada em níveis: Extremamente difícil 4 pts, Difícil 3, Médio 2, Fácil 1 — `NIV`/`NPTS`; ordem aleatória) | `#quem-sou-eu` |
  | 6 Profetas (33 nomes em 4 grupos, inclui "Ellen G. White" no grupo "Dom profético na Igreja Adventista") | `#profetas` |
  | 7 Ache o verso (array `TEMAS`: Apocalipse 10 palavras, Santuário 8, Discípulos 6, Novo Testamento 6, Antigo Testamento 6; `VERSO` é a lista plana com o índice do tema no fim; o celular mostra botões de tema e de palavra; palavras já jogadas ficam apagadas, `din-verso-feitos`; cronômetro) | `#ache-o-verso` |
  | 14 Onde está escrito? (24 frases; passo 1 mostra o livro, revelar mostra a referência) | `#onde-esta-escrito` |
| 15 Palavra embaralhada (30 palavras; `qScr` embaralha igual no celular e no telão; passos: dica, 1ª letra) | `#palavra-embaralhada` |
| 16 Que lugar é esse? (20 lugares, 4 dicas como Parábolas, tipo "Lugar") | `#que-lugar` |
| 17 Sábado e santuário (20 perguntas com resposta, versículo e explicação) | `#sabado-santuario` |
| 18 Verdadeiro ou falso: doutrinas (25, renderer de V/F via `VF()`) | `#vf-doutrinas` |
| 19 Daniel 2 e 7 (8 sequências, renderer da linha do tempo via `LIN()`) | `#daniel-2-7` |
| 20 As 3 mensagens angélicas (15, perguntas via `ASK()`) | `#tres-anjos` |
| 21 Batismo e Santa Ceia (15, perguntas via `ASK()`) | `#batismo-ceia` |
| Níveis: a TELA INICIAL separa as dinâmicas em Fácil/Médio/Difícil (`DLV` por número; fácil 2,4,8,9,12,15; médio 1,3,5,7,10,13,16,21; difícil 6,11,14,17,18,19,20). O usuário NÃO quer escolher nível antes nem dentro da dinâmica; as perguntas saem todas. Os dados de nível por pergunta (QLV, WLV, MLV, VLVS) continuam no código mas sem uso. | — |
| 8 Mímica (array `MIM`: Pessoa, História, Objeto, 30 palavras cada, com referência e texto do versículo ARA em `MIMT`; tocar no tipo mostra a palavra atual dele, `din-mimica-atual`, e só "Outra palavra" sorteia nova; botão "Zerar palavras" (2 toques) limpa `din-mimica-usados` e `din-mimica-atual`; sorteia sem repetir, `din-mimica-usados`; palavra escondida no celular até tocar; cronômetro; "Acertou!" mostra no telão) | `#mimica` |

- **Dinâmicas de lista (1, 2, 3, 4 e 6):** tocar num item deixa ele verde (#1f9d55) e tocar de novo desmarca. Botões: Desfazer e Recomeçar (pede 2 toques). Na tela do operador, os nomes sempre aparecem em ordem.
- **Telão mostra SOMENTE o que o operador clicou** (pedido do usuário em 07/12):
  - Listas: só os itens marcados, em verde, na ordem em que foram clicados. O item recém-clicado OCUPA A TELA TODA (fundo verde, letra ajustada ao tamanho) por 1,8 s e depois encolhe 0,75 s até o seu lugar na grade (funções `spotlight`/`endSpot`, classe `.spot`, alvo achado por `data-sp`, `.hold` esconde o alvo durante o voo). O mesmo destaque em tela cheia vale para cada nova dica de "Quem sou eu?" (2,6 s, com etiqueta do nível), para a resposta revelada (dourado) e para a palavra da Mímica ao tocar "Acertou!". Em "Quem sou eu?" o telão mostra o título "Quem sou eu?" enorme em dourado (`.tvwho`, 9vw) acima das dicas. Antes de qualquer clique aparece "Os nomes falados vão aparecer aqui".
  - Quem sou eu?: a dica mais nova fica GRANDE num quadro (`.tvhint`, 4,4vw) e as anteriores ficam numa lista menor acima, cada uma com a etiqueta colorida do nível. Ao revelar, aparece o nome e todas as dicas.
  - Mímica: tipo (ícone + nome), "?" e cronômetro; a palavra só aparece depois de "Acertou!".
  - Ache o verso: "?" até o operador apertar "Valendo!" ou "Mostrar versos".
  - O placar aparece sempre que houver jogadores, inclusive com o telão na tela inicial.
  - Os botões antigos "Esconder nomes no telão" e "Embaralhar no telão" foram REMOVIDOS por ficarem sem função. As variáveis `hidden`, `mix` e `perm` continuam no JS e no `publish()`, mas não fazem nada; dá para apagar.
- **Placar global:** é o mesmo em todas as dinâmicas, menos na tela inicial. Tem campo para nome, botões +1 e −, × para remover (pede 2 toques) e "Zerar pontos" (pede 2 toques). É um único `<div id="score">`, que `route()` move para o `.slot` da seção visível.
- **Placar no banco (Firebase):** projeto Firebase `dinamica-igreja`, Firestore, documento `placar/atual` com os campos `jogadores` (lista de `{name, pts}`) e `atualizado` (número). Acesso pela API REST (`fetch` em `firestore.googleapis.com` com a apiKey do app web, sem SDK): leitura a cada 2 segundos e gravação com PATCH a cada mudança. Se o banco não responde, o placar continua só no `localStorage`, e o aviso `#cloudSt` fica vermelho.
  - **Funcionando desde 07/12:** Firestore `(default)` criado no plano grátis Spark, local escolhido pelo usuário [VERIFICAR], e regras publicadas. Testado com dois navegadores: um ponto dado num apareceu no outro em até 4 segundos. Gravar um campo diferente de `jogadores` e `atualizado` dá 403, como esperado.
  - Regras do Firestore: leitura de `placar/{doc}` liberada para todos; gravação só com as chaves `jogadores` e `atualizado`, sendo `jogadores` uma lista de até 100 itens.
  - O login do Firebase CLI não foi concluído. O usuário nunca colou o código de autorização. As chaves do app foram coladas por ele mesmo.
- **Placar por equipes:** o placar tem "Equipes" (criar, +1, −, × remover) e "Membros". Cada membro tem um seletor de equipe. Total da equipe = pontos diretos da equipe + soma dos pontos dos membros dela. No Firestore, equipes e membros ficam juntos na lista `jogadores`, cada item com `{name, pts, tipo: "equipe"|"membro", equipe}`, por isso as regras não precisaram mudar. No `localStorage`: `din-placar` (membros) e `din-equipes`. No telão, as equipes aparecem primeiro e os membros embaixo, em letra menor.
- **Velocidade da tela 2:** a janela `?telao` escuta ao vivo pelo SDK do Firebase 10.12.2, carregado de www.gstatic.com com `import()` dinâmico (`onSnapshot` em `telao/atual` e `placar/atual`). A consulta REST a cada 500 ms fica como reserva: com a escuta ativa, só roda a cada 4 s. O operador grava por REST, 60 ms depois de cada mudança. Medido deste ambiente de nuvem: cerca de 1,1 s, sendo 0,85 s só a ida e volta de rede daqui. Do Brasil deve ficar perto de 0,5 s [VERIFICAR com o usuário]. Não dá para ficar abaixo do tempo de rede de uma gravação mais uma notificação.
- **Só o aparelho em que alguém toca grava o estado do telão** (`userActed` muda com pointerdown/keydown; `remoteRender` bloqueia o envio quando a tela é redesenhada por causa do banco). Antes disso, um segundo aparelho só olhando apagava as marcações na tela 2.
- **Telão em outro aparelho:** o operador também grava o estado do telão no documento `telao/atual` do Firestore, com os campos `estado` (texto JSON) e `atualizado`, 250 ms depois de cada mudança. A janela `?telao` lê esse documento a cada 1 segundo e usa o estado mais novo pelo campo `ts`. As regras precisam ter o bloco `match /telao/{doc}` (leitura liberada; gravação só com `estado` sendo texto de menos de 20000 caracteres e `atualizado`). Regras publicadas e testadas em 07/12: o PATCH responde 200, e a tela 2 em outro navegador mostrou os itens clicados em até 3 segundos.
- **Monitor 2:**
  - O botão `[data-proj]` abre `index.html?telao` numa janela nova.
  - Se o navegador permitir `getScreenDetails`, a janela já abre posicionada no outro monitor.
  - A janela do telão lê o estado por `BroadcastChannel("dinamica-igreja")` e pelo evento `storage` da chave `din-live`.
  - O botão `[data-tvtoggle]` ("Telão: mostrando" / "Telão: pausado") faz o telão mostrar só a logo.
- **Cópia no Claude:** existe um artefato com o mesmo `index.html`: https://claude.ai/artifact/CbAjPjNBFKbC7BG7Kx9o3S (slug `5dd9cf70-ee22-458d-8f03-2b92d4a766f5`, última versão `1797049614-8fc9`). Ali o monitor 2 não funciona, porque a moldura bloqueia `window.open`.
- **Nada ficou pela metade.**
- **Próximo passo:** perguntar ao usuário o que ele quer. Sugestões já oferecidas e ainda sem resposta:
  - mais palavras no "Ache o verso" (Selo, Cordeiro, Sábado, Babilônia, Três anjos);
  - placar por equipes;

## 3. Erros (o que não repetir)
- **Não dá para ativar o GitHub Pages pela API:** `gh api -X POST repos/.../pages` responde 403, "Access to this GitHub API path is not permitted through this proxy". O usuário ativou à mão (Settings, Pages, Deploy from a branch, `main`, `/ (root)`).
- **O MCP do GitHub não conecta** (ERR_PROXY_TUNNEL). Use o `git` com a URL de clone que o `add_repo` devolve.
- **O proxy bloqueia o `curl` para `*.github.io`** (CONNECT 403). Para conferir o site no ar, use `firecrawl_scrape` com `maxAge: 0`.
- **Ao enviar, o GitHub avisa "This repository moved. Please use the new location: https://github.com/gugaftv01/DINAMICA_IGREJA.git".** O push funciona mesmo assim. O nome com maiúsculas é o oficial.
- **Armadilha de JS:** tudo fica dentro de um bloco `{ }`. Variáveis com `let`/`const` usadas por funções chamadas cedo (`TV`, `bc`, `started`) precisam ficar declaradas logo depois de `save`. Antes disso dá erro de TDZ: `renderPlayers()` chama `publish()` antes de `route()`.
- **Armadilha de CSS:** regra genérica como `.card span{}` pega também o `<span class="num">`. Use classes específicas (`.card .d`).
- **No telão de Livros, "Tessalonicenses" fica no limite da largura:** 7 colunas, fonte 1.3vw. Não aumente a fonte nem o número de colunas.
- **Bugs abertos:** nenhum conhecido. **[VERIFICAR]** os trechos de versos do Ache o verso (versão ARA) foram escritos de memória. O usuário foi avisado para conferir na Bíblia.

## 4. Acertos (o que manter)
- **Publicar direto no `main`:** o usuário pediu "Pode publicar". O fluxo é commit no ramo `claude/dinamicas-igreja` e depois push desse ramo para `main` (`git push origin claude/dinamicas-igreja:main`). O GitHub Pages atualiza sozinho em 1 ou 2 minutos.
- **Sempre republicar o artefato também** (`publish_files` com o slug e a `base_version` mais recente).
- **Um arquivo só (`index.html`)**, sem frameworks, para funcionar no GitHub Pages e offline.
- **O estado fica no `localStorage` do aparelho**, com prefixo `din-`:
  - `din-<lista>`: índices marcados, em ordem, para o Desfazer;
  - `din-<lista>-hide`, `din-<lista>-mix`, `din-<lista>-perm`: sobras das opções antigas de esconder e embaralhar, sem uso;
  - `din-placar`: `[{name, pts}]`;
  - `din-tvon`: telão ligado ou pausado;
  - `din-live`: estado completo enviado para o telão.
- **Os dados ficam em arrays no topo do script:** `LISTS` (cada lista com `n`, `title`, `desc`, `w`, `big` e `tv:[colunas, fonte, altura]` para o telão), `VERSO` e `WHO`. Para acrescentar uma dinâmica de lista, basta uma entrada em `LISTS`. O menu é montado sozinho, em ordem por `n`.
- **Toda função `render*` termina chamando `publish()`.** Nada é enviado antes de `started=true`, e a janela do telão (`?telao`) nunca envia nada.
- **Visual:** verde-azulado escuro `#0e3b43`, dourado `#f2c14e` e verde `#1f9d55` para "já falado" (o vermelho `#d7263d` sobrou só em avisos). Fontes Cinzel (títulos) e Nunito Sans. O telão usa unidades vw/vh, pensado para 1920×1080.
- **Preferências do usuário:**
  - escreve em português, de forma informal, muitas vezes pelo celular (app do Claude no iOS);
  - quer explicações simples, sem termos técnicos;
  - quer as coisas publicadas e funcionando, não só o código;
  - ações destrutivas devem pedir 2 toques;
  - no telão, nada pode dar dica da ordem (decoreba): só aparece o que ele clicou e o placar;
  - conteúdo com visão adventista (IASD).

## 5. Arquivos e comandos
- `index.html`: o site inteiro, com 454 linhas.
- `README.md`: só o título.
- `HANDOFF.md`: este arquivo.
- **Repositório:** `gugaftv01/DINAMICA_IGREJA` (público). Para baixar numa sessão nova, rode `add_repo` com owner `gugaftv01` e repo `DINAMICA_IGREJA`, e depois `git clone --depth 1 https://github.com/gugaftv01/dinamica_igreja /home/user/dinamica_igreja`.
- **Testar** (o Playwright e o Chromium já vêm instalados): sirva o arquivo por HTTP, porque o `BroadcastChannel` precisa de origem real. Exemplo: `python3 -m http.server 8765 -d /home/user/dinamica_igreja`. Depois, num script Node com `require('playwright')`:
  1. abra `http://localhost:8765/#livros` como operador;
  2. clique em `#game [data-proj]` e capture a janela nova com `ctx.waitForEvent('page')`;
  3. clique em `.tile[data-k="0"]` e confira que a janela do telão mostra só esse item como `.tvt.used`;
  4. escute `pageerror` nas duas páginas.
- **Publicar:**
  1. `git add index.html && git commit -m "..."` (no fim da mensagem, as linhas de atribuição pedidas pelo ambiente);
  2. `git -c push.negotiate=true push origin claude/dinamicas-igreja`;
  3. `git -c push.negotiate=true push origin claude/dinamicas-igreja:main`;
  4. `publish_files` com slug `5dd9cf70-ee22-458d-8f03-2b92d4a766f5`, `base_version` = última versão (hoje `1797049614-8fc9`) e `files: [{as: "index.html", path: "/home/user/dinamica_igreja/index.html"}]`.
- **Conferir no ar:** `firecrawl_scrape` em https://gugaftv01.github.io/DINAMICA_IGREJA/ com `maxAge: 0`.

- **Números (08/12):** Pragas, Mandamentos e Discípulos (`big:1`) mostram o número no celular e no telão; o destaque em tela cheia leva a etiqueta `L.ord` ("4º mandamento", "1ª praga", "1º chamado").
- **Relógio (08/12):** o telão conta pelo próprio relógio a partir de quando recebe o "Valendo!" (`tvClk`/`tvBase`), então diferença de horário entre aparelhos não faz mais o tempo começar adiantado. No celular, tocar no relógio também começa a contar do zero.
- **Espaços numerados no telão (08/12):** nas listas numeradas (`big:1`) o telão mostra todos os números em ordem; o que ainda não foi falado fica como quadro tracejado vazio só com o número (`.tvt.empty`). As outras listas continuam mostrando só os itens falados, na ordem do clique.
- **Dicas nas listas numeradas (08/12):** Pragas, Mandamentos e Discípulos têm `hints` (uma dica por item) e o botão "Dica" na barra. Ele abre `#hPanel` com os números ainda não falados; tocar num número mostra a dica no celular e no telão (tela cheia por 2,6 s, depois fica num quadro dourado `.tvhint.gold` acima da grade, e o espaço do número fica com borda dourada `.ask`). A dica some sozinha quando o item é marcado, com "Tirar do telão" ou com Recomeçar. Guardada em `din-<lista>-dica` e enviada no estado como `hint`.
- **3 dicas por item (08/12):** cada item numerado tem 3 dicas, da mais difícil à mais fácil: `hints[k]`, `hints2[k]` e uma 3ª automática, `quase()`, que mostra o começo da resposta e quantas palavras ou letras ela tem (`hintsOf`). No celular, o botão "Mais uma dica (2 de 3)" libera a próxima (`hLv`, guardado em `din-<lista>-dicanv` e enviado no estado). No telão, cada nova dica salta em tela cheia ("Dica 2 de 3 · 4º mandamento") e as anteriores ficam pequenas embaixo (`.tvold`).
- **Referências bíblicas (08/12):** `refs` em Pragas, Mandamentos, Discípulos e Profetas, e uma 5ª coluna em cada tipo de `MIM`. Ellen G. White usa Apocalipse 12:17; 19:10, a base do dom profético. A referência aparece quando o item é marcado ou revelado: no quadro do celular (`.rf`), no quadro do telão e embaixo da palavra no destaque em tela cheia (`.spref`). Quem sou eu? também mostra a referência no destaque da resposta. Livros da Bíblia não tem referência.
- **Telão em qualquer tela (08/12):** os tamanhos do telão usam a unidade `--u` (em `#tv`): `min(1vw,1.78vh)` na tela deitada e `min(2.4vw,1.25vh)` na tela em pé, em vez de `vw`. Tela em pé (celular): placar vai para baixo, a página rola, as grades usam no máximo 3 colunas (listas numeradas: 2, ou 1 nos Mandamentos) e a letra mínima é `1.9*--u` (`tvCols`, `tvF`, `tall()`). O telão redesenha ao girar ou mudar o tamanho. O aviso "Clique aqui para tela cheia" some depois de 10 s. Testado em 390×844, 844×390, 1920×1080, 1024×768 e 2560×1080.
- **Dica por ícone (08/12):** as dicas em texto das listas foram trocadas por ícones (`icons`, 2 emojis por item) em Pragas, Discípulos, Mandamentos e Livros da Bíblia. Nos Livros, o painel mostra os nomes dos livros ainda não falados e o telão mostra só "Dica" com os ícones, sem o nome. Quem sou eu? continua com dicas em texto.
- **Encaixe automático (08/12):** listas com `fit:1` (Livros e Profetas) usam `fitBox`, que testa de 2 a 12 colunas e o maior tamanho de letra em que todos os quadros cabem na altura livre da tela, sem cortar nomes. Vale no celular (`fitList`, `#gBody.fit`) e no telão (`.tvgrid.fit`). O resultado fica guardado por tamanho de tela e é recalculado ao girar. Num iPhone, os 66 livros cabem com letra de cerca de 10 px. Em telas muito baixas, como o iPhone SE, sobra uma rolagem pequena.
- **Barra compacta no celular (< 600 px):** os botões viram ícones (`data-ic`): ← Início, 💡 Dica, ↶ Desfazer, ⟲ Recomeçar (pede 2 toques), 🖥️ Projetar, 📺 Telão, ⛶ Tela cheia. O de Tela cheia some onde o navegador não tem tela cheia (iPhone).
- **Dica com itens já acertados (08/12):** o painel de dica mostra todos os itens, e os já acertados aparecem com ✓ (`.hnums .ok`), mas continuam valendo para dar dica. A dica só some quando o próprio item da dica é marcado naquele momento. No Ache o verso, as palavras já jogadas ganham ✓ em vez de ficarem apagadas.
- **Login Google (12/12):** as duas telas (`index.html` e `?telao`) abrem com o portão `#gate`. `startAuth()` usa Firebase Auth (popup Google); `checkAccess()` lê `placar/atual` com o token: 200/404 libera, 401/403 mostra "sem permissão". A janela do telão aberta pelo mesmo navegador entra direto (sessão do Firebase é por site). Todas as chamadas REST passam por `aFetch()` com `Authorization: Bearer`. Sem internet: botão "Usar só neste aparelho" (sem nuvem). Quem é ADM é decidido **só nas regras do Firestore** (lista de e-mails no console, fora do repositório). `clean()` valida o estado recebido do telão (corrige a injeção de HTML por `pts`/`mim.w`).
- **Dicas em 4 níveis (12/12):** `HW` (livros, pragas, mandamentos, discipulos, profetas) = 4 dicas por item, de Extremamente difícil a Fácil (`NIV`). Livros sem ícones (`delete LISTS.livros.icons`); listas numeradas mostram ícone + palavras. Estado novo `hl` (nível mostrado, 0–3, salvo em `<lista>-dical`); botão "Mais uma dica" no celular; telão usa `hintBanner`/`hintSpot` (salta na tela cheia a cada nível).
- **Dinâmicas 9 a 13 (12/12):** `QZ` com parabolas, quem-disse, linha-do-tempo, verdadeiro-ou-falso, complete-o-versiculo (hash = chave). Uma tela só (`#quiz`, `renderQuiz`); estado `qz:{g,i,pos,st,rv,p}` (p = ordem embaralhada da linha do tempo), validado em `clean()`. Ordem de cada uma salva em `qz-<chave>`. Telão no ramo `s.view==="quiz"` de `renderTV`.
- **Parábolas com palavras e Linha do tempo interativa (12/12):** `parabolas` virou "Parábolas e milagres" com 4 dicas em palavras (itens `[resposta, ref, tipo, [4 dicas]]`). Linha do tempo: o operador toca as letras na ordem falada; `qPk` = quantos no lugar, `qErr` = erros. Erro → `badFlash()` no telão (tela treme e fica vermelha) quando `err` aumenta.
- **Versículos na ARA (12/12):** todas as citações (Ache o verso, Complete o versículo, Quem disse?, frases entre aspas nas dicas, 3º mandamento) conferidas com o texto da ARA de github.com/damarals/biblias (MIT) e corrigidas; as 266 referências existem. Ao escrever conteúdo novo, copiar o texto da ARA.
- **Linha do tempo com Conferir (12/12):** o ADM toca os fatos na ordem falada (`qSel`, tocar de novo desmarca) e aperta "Conferir ordem" (`qCheck`). Errado: `qWrong` (fora do lugar) fica vermelho no celular e no telão, `qErr`++ dispara `badFlash()`; certo: `qWin` + `qRv`.
- **Confete e pódio (12/12):** botão 🎉 ao lado do líder (equipes e membros) → `cf={n:Date.now(),name,k}` → `confetti()` (canvas) no celular e no telão, com o nome em destaque. Botões "🏆 Pódio das equipes/membros" (a partir de 2) → `pod={k,on}`: tela `#podPh` no celular e pódio no telão (`podHTML`, 3º→2º→1º subindo, confete automático); 4º em diante em lista.

- **Vídeo explicativo (12/12):** `prototipo-redesign/video-quem-sou-eu.mp4` (fora do git), 40 s vertical, sem áudio. Narração gerada na ElevenLabs (voz Gabriel, flow 2N5zVkT7fRWiQDJdnkTn), não baixada porque o host elevenlabsusercontent.com está bloqueado. A animação já segue o tempo da narração: basta juntar o áudio a partir do 0 s.

## Atualização 19/12/2026
- **Edição de Natal** no início (grupo próprio, antes do nível fácil): 22 Quem disse isso? (`natal-quem-disse`, usa o modo `ASK`), 23 Mímica do presépio (`#mimica-natal`, categoria `presepio` em `MIM`, só ela aparece; a Mímica normal continua com 3 categorias), 24 Linha do tempo do nascimento (`natal-linha`, usa `LIN`). Textos da ARA.
- **Visual:** cartões do menu com desenhos coloridos (`DIL`/`DIC`), nome na cor do nível, nível difícil roxo (#7b2cbf); botões da barra com ícones desenhados (máscara SVG). No celular cada botão mostra ícone + palavra (`data-short`).
- **Offline:** `sw.js` guarda a página, as fontes e o SDK do Firebase no primeiro acesso; depois o site abre sem internet no mesmo navegador. Aparece o aviso “Site já carregado. Modo offline ativado.” (`#offBar`, não aparece no telão). Placar online e login só sincronizam com internet. Sem internet, a tela de entrada sempre oferece “Usar só neste aparelho”. Ao mudar `sw.js`, troque o nome do `CACHE`.
- `manifest.webmanifest` e `icon.svg` permitem instalar como app.
- **20/12/2026:** Mímica do presépio passou a se chamar “Mímica de Natal”. Novas na Edição de Natal: 25 Palavra embaralhada de Natal (`natal-embaralhada`, usa `SCR`), 26 Ache o verso de Natal (`#natal-verso`, tema `natal` em `TEMAS`, só ele aparece), 27 Que lugar é esse? Natal (`natal-lugar`) e 28 Quem sou eu? Natal (`natal-quem-sou`, tipo “Personagem”), as duas usando `CLU`. Cache do `sw.js` em v2.
