import type { ChangelogEntry } from "./changelog.js";

export const ptBREntries: ChangelogEntry[] = [
  {
    version: "3.0.2",
    date: "2026-12-25",
    highlights: [
      "A revisão do espaço de trabalho, a aprovação de planos, o log de auditoria e a recuperação de transcrições estão mais seguros: comandos de diff do Git ignoram hooks, fsmonitor e auxiliares textconv do repositório, a aprovação de Plan/Goal segue a permissão da sessão proprietária, nomes de chaves de credenciais são mascarados antes de gravar a auditoria, e finais de transcrição rasgados não fazem mais as atualizações de mensagens falharem.",
      "As ferramentas do Windows estão mais fiéis: objetos de pipeline do PowerShell usam a formatação do console enquanto preservam stderr nativo e códigos de saída, e Read/Edit mantêm arquivos UTF-16 LE/BE com BOM em sua codificação e ordem de bytes originais.",
    ],
  },
  {
    version: "3.0.1",
    date: "2026-12-24",
    highlights: [
      "Os cabeçalhos da lista de projetos e do editor da tela agora reservam a faixa da barra de título da janela e quebram em larguras estreitas; título, Importar JSON, Abrir bancada e Novo vídeo permanecem totalmente visíveis.",
      "Nós de imagem com saída agora oferecem a ação Nó de imagem para vídeo no inspetor, além da derivação pela caixa de diálogo de prévia.",
    ],
  },
  {
    version: "3.0.0",
    date: "2026-12-23",
    highlights: [
      "Nova tela de mídia infinita: coloque imagens e vídeos da biblioteca em um quadro visual, escreva prompts em notas de texto, conecte imagens de referência e quadros inicial/final de vídeo e mantenha cada render como referência da biblioteca.",
      "Organize um quadro com seleção múltipla e seleção em laço, alinhar/distribuir e guias de encaixe, molduras de grupo com título que recolhem e movem juntas, notas de texto, alças de redimensionamento, deslocamento pelo teclado, busca de nós, localizar e substituir e desfazer/refazer de um passo que sobrevive à reabertura.",
      "Gere diretamente nos nós da tela e enfileire seleções pelo serviço de workbench existente, com progresso, novas tentativas, pausar/retomar, parar, parar ao falhar e trabalhos em espera restaurados pausados ao reabrir.",
      "Trabalhe com saídas em uma prévia maior com paginação, abrir/salvar/mostrar na pasta/copiar caminho, dimensões da imagem e duração do vídeo, exportação em lote nomeada pelo título do nó e importação, mesclagem e exportação JSON de quadros completos.",
      "Os documentos da tela ficam no host-core schema v31 com verificação otimista de revisão; arquivos ausentes da biblioteca viram marcadores, o histórico de desfazer e as filas pendentes são salvos por tela e o caminho de 500 nós evita buscas lineares repetidas.",
      "Hosts SSH do Windows podem autenticar com senha por um auxiliar askpass executado pelo binário do aplicativo; o segredo fica apenas em um arquivo 0600 temporário e nunca aparece na linha de comando SSH.",
    ],
  },
  {
    version: "2.17.1",
    date: "2026-12-15",
    highlights: [
      "A linha de métricas do Host em Connections agora atualiza a cada dez segundos enquanto o link está aberto, mantendo fila, aprovações pendentes e RSS atuais.",
    ],
  },
  {
    version: "2.17.0",
    date: "2026-12-15",
    highlights: [
      "Um interruptor de emergência remoto no nível do Host: criar `remote-control.disabled` no diretório de dados remoto cancela turnos na fila, derruba conexões ativas e recusa novas; turnos em execução e sessões locais continuam. Remova o arquivo para reativar.",
    ],
  },
  {
    version: "2.16.2",
    date: "2026-12-14",
    highlights: [
      "O cartão Connections mostra o instantâneo operacional do Host pareado — clientes, sessões, turnos na fila, aprovações pendentes e RSS — e o limpa quando o link cai.",
    ],
  },
  {
    version: "2.16.1",
    date: "2026-12-13",
    highlights: [
      "Os detalhes do plugin marcam uma versão assinada do catálogo com um selo Signed e explicam que o host verifica a assinatura antes de instalar.",
    ],
  },
  {
    version: "2.16.0",
    date: "2026-12-13",
    highlights: [
      "Pacotes do marketplace podem carregar uma assinatura Ed25519 do publicador. O host a verifica antes do download e fixa a chave do publicador na primeira instalação assinada; uma troca posterior de chave ou atualização sem assinatura é recusada. Schema inalterado.",
    ],
  },
  {
    version: "2.15.5",
    date: "2026-12-13",
    highlights: [
      "Os limites de permissão remotos agora são aplicados na porta de ferramentas: o turno durável congela o modo efetivo e um valor mais amplo nunca pode ampliar a execução. Schema v30.",
    ],
  },
  {
    version: "2.15.4",
    date: "2026-12-13",
    highlights: [
      "Excluir uma mensagem em uma sessão longa acontece dentro do host-core, sem enviar o restante da transcrição contra o limite de 64 MiB da requisição ao host.",
      "O menu da linha do projeto mede a própria altura antes de se posicionar, mantendo o último item dentro da janela.",
    ],
  },
  {
    version: "2.15.3",
    date: "2026-12-12",
    highlights: [
      "Builds do APK tentam espelhos do Maven Central primeiro para que um runner CI compartilhado não perca o APK por HTTP 429.",
    ],
  },
  {
    version: "2.15.2",
    date: "2026-12-12",
    highlights: [
      "Os processos host de plugins agora rodam sob o modelo de permissões do Node: escritas diretas, processos filhos, workers e addons nativos são negados; as capacidades continuam pelo broker do host.",
    ],
  },
  {
    version: "2.15.1",
    date: "2026-12-11",
    highlights: [
      "Claude Code e OpenCode agora transmitem as respostas, retomam a sessão salva e registram o uso de entrada/saída/cache no transcript.",
      "O OpenCode agora lê o texto real da parte e os campos de tokens do step_finish, em vez de descartá-los.",
    ],
  },
  {
    version: "2.15.0",
    date: "2026-12-11",
    highlights: [
      "Claude Code e OpenCode agora rodam como sessões de worktree de primeira classe ao lado do Codex, com o mesmo transcript, busca, exportação e Stop.",
      "As respostas do Codex chegam ao transcript durante o turno, e o adaptador recusa versões de CLI não suportadas.",
      "Worktrees podem aplicar as mudanças ao projeto sem commit; conflitos nomeiam os arquivos e mantêm o checkout pronto para correção.",
    ],
  },
  {
    version: "2.14.0",
    date: "2026-12-10",
    highlights: [
      "O Codex agora é um runtime de sessão de primeira classe: crie uma tarefa Codex em um worktree, mantenha o thread entre reinícios e veja os dois lados de cada turno no transcript normal. Schema v29.",
    ],
  },
  {
    version: "2.13.0",
    date: "2026-12-09",
    highlights: [
      "As conversas de revisão do Codex em worktrees agora sobrevivem ao fechamento do diálogo e à reinicialização, com uma ação para limpar. Elas continuam separadas do transcript principal.",
    ],
  },
  {
    version: "2.12.0",
    date: "2026-12-08",
    highlights: [
      "A revisão do Codex em worktrees agora aceita perguntas de acompanhamento no mesmo thread. A conversa fica no diálogo e não é salva.",
    ],
  },
  {
    version: "2.11.0",
    date: "2026-12-08",
    highlights: [
      "A revisão de worktree pode executar uma passagem única e somente leitura do Codex no checkout. Ele não pode editar arquivos e o resultado fica no diálogo.",
    ],
  },
  {
    version: "2.10.0",
    date: "2026-12-07",
    highlights: [
      "A janela de worktree pode fazer merge com um commit normal `--no-ff` além do squash; conflitos ainda são abortados antes do commit do projeto.",
    ],
  },
  {
    version: "2.9.0",
    date: "2026-12-07",
    highlights: [
      "As configurações detectam os executáveis instalados do Claude Code, Codex e OpenCode com um handshake apenas de versão; nenhum prompt ou ferramenta é habilitado.",
      "Metadados de worktree órfãos podem ser esquecidos explicitamente; a ação não apaga diretórios e recusa quando o checkout reaparece.",
      "A branch base do worktree pode ser uma referência remota como origin/develop; a checagem de merge compara o nome real da branch.",
    ],
  },
  {
    version: "2.8.0",
    date: "2026-12-07",
    highlights: [
      "Cada projeto pode escolher uma branch base local para tarefas isoladas; vazio usa a branch atual e uma branch desconhecida é recusada antes de gravar a sessão.",
      "Sessões isoladas são marcadas com sua branch de worktree na lista e na gaveta do telefone, sem controles de merge ou descarte.",
    ],
  },
  {
    version: "2.7.1",
    date: "2026-12-07",
    highlights: [
      "Os arquivos `.env` e `.env.local` copiados agora entram na lista de exclusão do worktree, então checkpoint e squash merge não podem confirmá-los. O E2E real de Electron verifica que o arquivo chega ao checkout sem entrar no commit de merge.",
    ],
  },
  {
    version: "2.7.0",
    date: "2026-12-07",
    highlights: [
      "Copia `.env` e `.env.local` para o checkout de uma tarefa isolada quando solicitado na janela de worktree. A lista fixa recusa links simbólicos, limita arquivos a 256 KB e não sobrescreve um arquivo existente.",
    ],
  },
  {
    version: "2.6.2",
    date: "2026-12-06",
    highlights: [
      "Status, diff, merge, discard e prepare do worktree agora chegam ao handler RPC do host; antes desta correção a UI respondia method not found depois de criar o worktree.",
      "Um E2E real de Electron para o fluxo de worktree: criar uma sessão isolada, mostrar o diff, fazer merge e verificar que o checkout é removido.",
    ],
  },
  {
    version: "2.6.1",
    date: "2026-12-06",
    highlights: [
      "A preparação automática de worktrees agora se limita a Node, Cargo e Go; instaladores Python continuam no caminho manual do checkout, para que a ação de um clique não execute código de backend de build.",
      "Um projeto não pode ativar o worktree isolado por padrão até que uma branch git seja carregada; projetos já ativados ainda podem desativá-lo.",
      "O diálogo de revisão do worktree agora aceita uma mensagem de commit squash opcional em vez de sempre usar o padrão do host.",
    ],
  },
  {
    version: "2.6.0",
    date: "2026-12-06",
    highlights: [
      "As tarefas novas podem rodar em um worktree git isolado: revise o diff, abra o checkout, instale as dependências e então faça merge em um único commit squash ou descarte o worktree.",
      "Um projeto pode definir worktrees isolados como padrão para suas tarefas novas; as sessões isoladas são marcadas na barra lateral e no cartão de hover.",
      "Um checkout novo pode instalar dependências a partir de uma lista fixa de lockfiles com os scripts de ciclo de vida do Node desativados; tipos de projeto não suportados continuam manuais.",
    ],
  },
  {
    version: "2.5.1",
    date: "2026-12-05",
    highlights: [
      "O aviso de conexões agora tem preenchimento interno de verdade: ícone, texto e botão de ação não ficam mais colados nas bordas.",
      "A faixa de temas integrados agora quebra em várias linhas em vez de esconder a barra de rolagem; todos os temas continuam visíveis e clicáveis, mesmo em janelas estreitas.",
      "Cinco novas paletas integradas — Sea Salt, Celadon, Graphite, Dusk e Indigo — levam a grade a doze entradas e preenchem o lado vazio da linha.",
    ],
  },
  {
    version: "2.5.0",
    date: "2026-12-05",
    highlights: [
      "A biblioteca de skills agora conta cada uso e pode arquivar, bloquear e fixar uma skill sem mover seus arquivos. O bloqueio impede edições de conteúdo, o arquivamento a remove do catálogo ativo e a fixação a mantém no topo.",
      "Cada edição de skill preserva o documento anterior. O novo rollback em um passo o restaura, e o menu de Configurações reúne essas ações.",
      "Importar pacotes de skills ficou mais seguro: criar, editar, importar e gravar recursos do pacote rejeitam credenciais embutidas; recursos JavaScript/TypeScript são analisados antes de aceitos para execução local, carregamento dinâmico e `process.env`.",
      "As gravações no SQLite agora esperam com um limite; backfills grandes retomam de onde pararam após uma reinicialização, em vez de recomeçar.",
    ],
  },
  {
    version: "2.4.2",
    date: "2026-11-19",
    highlights: [
      "Uma resposta que começa a se repetir agora para na repetição. A parte que não era um laço permanece na transcrição, e o turno termina com um erro que pode ser tentado de novo, em vez de gastar todo o orçamento de saída.",
      "As prévias de saída do Bash agora mantêm o começo e o fim de um resultado longo. O corte só acontece em limites UTF-8 válidos, e o marcador informa quantos bytes foram perdidos dentro de uma linha cortada; assim, um resultado de asserção ou marcador de erro final não some mais enquanto o aviso diz que nada foi omitido.",
    ],
  },
  {
    version: "2.4.1",
    date: "2026-11-16",
    highlights: [
      "A página de informações do telefone voltou a mostrar uma única entrada de atualização. A linha do desktop também era desenhada ali, onde o electron-updater não existe: ela só podia avisar que esse pacote não instala atualizações.",
      "A atualização do telefone agora baixa antes do toque: o APK vai para o cache assim que uma versão mais nova aparece, e instalar só entrega o arquivo pronto ao instalador do sistema.",
      "Uma falha de download não imprime mais o erro de transporte. \"download-failed:timeout\" virou a frase que a linha já tinha para uma página de versões inalcançável.",
    ],
  },
  {
    version: "2.4.0",
    date: "2026-11-12",
    highlights: [
    "Mais dois canais: Yuanbao e Raft, ambos nos dois sentidos. Vinte e sete dos trinta e três candidatos já funcionam.",
    "O Yuanbao fala protobuf sobre um WebSocket: uma conexão, um handshake assinado, um ack para cada quadro, e o laço roda no Host ao lado do envio, então o protocolo é escrito uma vez só.",
    "O Raft é o de sondagem: o Host puxa um lote limitado da caixa de entrada, responde ao que encontra e confirma o cursor do lote só depois da entrega. Seus envios são os únicos fora do livro de entregas, porque o serviço não publica rota HTTP para postar.",
    "Corrigida uma falha de inicialização que podia derrubar a janela inteira: o Main calcula o próprio diretório em vez de depender do shim por bloco do empacotador, que um grafo de blocos alterado podia omitir em silêncio.",
    ],
  },
  {
    version: "2.3.1",
    date: "2026-11-10",
    highlights: [
      "Mais dois canais: BlueBubbles para iMessage por um Mac, e SimpleX pelo daemon que você executa — recebendo e enviando.",
      "BlueBubbles é a ponte que os clientes de iMessage já usam: o servidor roda em um Mac conectado ao Mensagens, e este host é o cliente dele. Uma resposta é reconhecida como eco da ponte e nunca relida como comando.",
      "SimpleX é o primeiro canal que fala apenas por WebSocket nas duas direções: o daemon é dono da identidade, então não há URL pública nem credencial para guardar.",
      "O capítulo de mensageria da especificação de ajustes agora diz o que foi entregue: 25 canais, os esquemas de assinatura do receptor compartilhado e os envios condicionais (as 48 horas do WeChat, a cota mensal do QQ, a regra de escrever primeiro do WhatsApp, a hora renovável do Graph).",
    ],
  },
  {
    version: "2.3.0",
    date: "2026-11-10",
    highlights: [
      "Dez canais novos — Feishu, apps do WeCom, LINE, SMS da Twilio, Google Chat, Microsoft Teams, WhatsApp Cloud, contas oficiais do WeChat, bots do QQ e Microsoft Graph — recebendo e enviando.",
      "Um receptor de callbacks compartilhado sustenta todos: a plataforma fornece apenas a verificação de assinatura e a projeção, então a janela de repetição, a deduplicação durável e o limite de corpo são escritos uma vez em vez de dez.",
      "A assinatura do Microsoft Graph se renova sozinha: dura uma hora, é estendida aos quatro quintos e recriada quando a plataforma diz que não existe mais.",
      "Cada nome na lista de plataformas agora diz o que realmente faz: os canais que funcionam podem ser configurados, e os que não funcionam dizem o que falta.",
    ],
  },
  {
    version: "2.2.9",
    date: "2026-11-08",
    highlights: [
      "Abrir uma conversa no telefone não deixa mais a lista de conversas por cima; a conversa cobre a lista, como um nível mais profundo deve fazer.",
      "A transcrição do telefone renderiza markdown: títulos, listas, código e citações aparecem formatados em vez de cerquilhas e crases cruas.",
      "Cada conversa pode ser renomeada ou excluída pelo telefone, e as duas ações rodam no computador via session/rename e session/delete, recarregando a lista em seguida.",
    ],
  },
  {
    version: "2.2.8",
    date: "2026-11-08",
    highlights: [
      "Abrir uma conversa longa no telefone agora pede ao computador as 200 mensagens mais recentes em vez do histórico inteiro, porque a camada HTTP passou a repassar os parâmetros de consulta à operação.",
    ],
  },
  {
    version: "2.2.7",
    date: "2026-11-08",
    highlights: [
      "As duas linhas de pareamento voltam a uma só: o campo e o token ocupam o espaço restante, o botão mantém a largura no fim da linha, e um token longo termina em reticências em vez de uma coluna de fragmentos.",
    ],
  },
  {
    version: "2.2.6",
    date: "2026-11-08",
    highlights: [
      "Dá para começar uma conversa pelo telefone: a tela de conversas de um computador tem a ação Nova, que cria a sessão lá com os modelos padrão daquele computador.",
    ],
  },
  {
    version: "2.2.5",
    date: "2026-11-07",
    highlights: [
      "As linhas de pareamento empilham: o campo do nome do dispositivo ganha borda própria e se lê como campo, e os botões ficam no fim da linha em vez de serem espremidos dentro dela.",
      "O código de pareamento tem 132px — dá para escanear de um telefone ao lado da tela e não aperta os ajustes em volta.",
    ],
  },
  {
    version: "2.2.4",
    date: "2026-11-07",
    highlights: [
      "O telefone agora se atualiza sozinho. As configurações consultam a página de versões e, quando há uma mais nova, baixam o APK e abrem o instalador do sistema.",
      "Os botões do acesso remoto mantêm o texto em uma linha; uma coluna de controle estreita quebrava o rótulo letra por letra.",
    ],
  },
  {
    version: "2.2.3",
    date: "2026-11-07",
    highlights: [
      "Um turno que para para perguntar agora pergunta também no telefone: o cartão mostra as decisões que aquele computador aceita de fato, e a resposta volta direto para o turno em andamento.",
      "Uma resposta aparece enquanto está sendo escrita em vez de chegar em um bloco no fim, porque o telefone lê os itens ao vivo do host e não apenas o histórico já assentado.",
      "A saída de uma ferramenta é uma linha discreta com o nome da ferramenta, e as mensagens de sistema do host ficam no computador em vez de virarem texto na conversa.",
    ],
  },
  {
    version: "2.2.2",
    date: "2026-11-07",
    highlights: [
      "A página remota do telefone agora tem três telas em vez de uma coluna comprida: os computadores, as conversas daquele computador e uma conversa. Voltar sobe um nível, não sai.",
      "O pareamento aceita o link que o computador copia: uma colagem leva o endereço e o token, um código escaneado pareia no mesmo toque, e digitar os dois à mão continua a um interruptor de distância.",
      "Um computador com milhares de conversas não coloca mais todas as linhas de uma vez: o telefone mostra o começo, filtra enquanto você digita e cresce ao rolar.",
    ],
  },
  {
    version: "2.2.1",
    date: "2026-11-06",
    highlights: [
      "O acesso remoto sobrevive a uma reinicialização do computador. Um listener ligado volta na inicialização e continua tentando enquanto a rede ainda sobe, em vez de deixar o telefone discando uma porta onde ninguém responde.",
      "A página remota do telefone foi refeita. Um computador é um cartão; ao abri-lo aparecem as conversas dele, e uma conversa aberta mostra o histórico e permite continuar falando nela.",
      "Um computador inalcançável agora diz o que verificar, em vez de imprimir as portas e os milissegundos da camada de socket.",
    ],
  },
  {
    version: "2.2.0",
    date: "2026-11-06",
    highlights: [
      "A central de aparências agora é uma galeria: cada tema aparece na superfície que realmente pinta, e um papel de parede animado roda atrás do seletor em vez de uma imagem parada. Editar, importar e excluir ficam no próprio cartão, então um tema deixou de ser um nome para se decorar.",
      "Um projeto de papel de parede animado pode ser uma cena ou uma página web, e vira fundo de tema direto: de uma pasta, de um ZIP ou arrastado para a janela. Projetos sem quadro de prévia ganham um na importação, de modo que cada cartão mostre a superfície que ele vai pintar.",
      "Cinco papéis de parede selecionados vêm com o app, com os nomes de quem os fez logo ao lado.",
      "O app do celular termina uma resposta longa em segundo plano em vez de perdê-la quando você troca de aplicativo, e uma tarefa agendada agora abre na hora, não minutos depois.",
      "A primeira execução no Android se explica em três telas: notificações, permanecer acordado enquanto uma tarefa roda e horários exatos de agendamento. Cada uma mostra o que o sistema permite agora, e todas podem ser puladas.",
      "A aparência 千凝 (raposa) foi aposentada.",
    ],
  },
  {
    version: "2.1.0",
    date: "2026-10-27",
    highlights: [
      "Mascaramento de saída, desativado por padrão. Quando ativado, uma requisição que levaria uma chave de API, uma string de conexão ou um número de documento chega ao modelo com um marcador tipado, e um telefone chega como outro número da mesma forma — não há nada para o modelo reagir, e o valor real é restaurado antes de a resposta ser lida. Uma reescrita que falha faz a requisição falhar em vez de enviá-la sem máscara.",
      "A linha abaixo do interruptor informa quantos valores estão guardados e permite apagá-los. Apagar é imediato, não pode ser desfeito e não reescreve mensagens que já mostram um substituto.",
    ],
  },

  {
    version: "2.0.0",
    date: "2026-10-26",
    highlights: [
      "Três novas entradas na mensageria que não são mais um adaptador de chat. O Signal conecta um canal criptografado onde a regra sobre quem pode falar é do produto, não do transporte. Um endpoint local de mensageria aceita um token que é a identidade inteira, para que automação sem cliente de chat abra uma sessão. E um webhook de entrada compartilhado dá a cada plataforma compatível um endereço público, `/webhooks/<platform>`, assinado com timestamp e id de entrega e respondido antes de o turno começar, para que uma resposta lenta não perca mensagem.",
      "Visualizações embutidas: um agente pode deixar um artefato limitado — HTML, SVG, JSON, CSV ou texto — na transcrição como cartão. Vem desligado e a prévia roda em sandbox sem scripts e sem acesso ao aplicativo. Um segundo interruptor permite os scripts do próprio artefato — ainda origem opaca, ainda sem rede —, e Salvar como visual mantém uma resposta pronta como artefato sem pedir ao modelo que a escreva de novo.",
      "As skills agora são entregues, não apenas anunciadas. O catálogo é agrupado, cada descrição cabe em um orçamento de 120 caracteres e uma correspondência lexical conservadora pode pré-carregar no máximo um corpo com a primeira mensagem. Um grupo cujos membros dependem todos de um modelo não configurado sai inteiro da lista, e `pnpm skills:usage` lê as contagens locais de carregamento que tornam a próxima poda uma questão de evidência.",
      "Um turno só é abortado quando o aborto foi aceito. Um cancelamento que falhava, expirava ou era recusado encerrava o turno como parado enquanto o trabalho continuava; agora o encerramento segue a resposta, e uma requisição falha termina com seu próprio código de erro. Abortar uma sessão que a runtime não conhece não relata mais sucesso por não fazer nada.",
      "A busca web hospedada volta a rodar no kernel 1.4.0. O pi-ai 1.4.0 removeu a ferramenta de servidor do provedor, então a runtime restaura os blocos de busca, seu replay e a ligação do adaptador por hooks públicos em vez de aplicar patch no adaptador. A mesma atualização corrige o corte do stream de Responses após o evento terminal e a dobra de raciocínio entre modelos ao restaurar uma sessão.",
      "Correções menores. A pergunta ao sair pertence ao aplicativo e agora aparece também pela bandeja. Um endpoint próprio compatível com OpenAI não recebe mais `reasoning_effort` que nunca declarou suportar.",
    ],
  },
  {
    version: "1.0.0",
    date: "2026-10-19",
    highlights: [
    "Nove canais de mensagens agora ligam o aplicativo a serviços reais, nos dois sentidos: Telegram, Slack, Discord, Mattermost, Matrix, IRC, Home Assistant, ntfy e e-mail enviam a resposta de um turno e recebem a próxima mensagem, sobre um transporte que o produto realmente fala e não sobre um webhook que só conhece resumos. Uma credencial nunca faz parte de um registro salvo: ela vai para o cofre de segredos do host sob a própria referência, e desligar um canal apaga a configuração mas deixa o token onde estava. A página lista as trinta e três plataformas que o catálogo do produto cobre; as vinte e quatro que esta versão ainda não consegue rodar dizem que tipo de trabalho falta — uma conexão de saída permanente, um endpoint de callback público, um polling ou uma ponte local, um transporte que não é canal de conversa, ou a aprovação da plataforma —, porque “sem suporte” sem o motivo não é um fato com que alguém possa agir.",
    "Oitenta e três habilidades vêm dentro do aplicativo, antes eram três, e o aplicativo as descobre no diretório de recursos em vez de numa lista mantida à mão, então uma habilidade instalada é uma habilidade oferecida. Elas cobrem o trabalho para o qual o produto é de fato usado — documentos que alguém entrega a você, imagem e som, ler um sistema e descobrir por que ele quebra, e manter um produto que você não escreveu — e cada uma traz uma nota de procedência, verificada na CI, em vez de texto alheio sem origem declarada.",
    "Uma sessão remota agora é tão completa quanto uma local. O terminal dela passa pelo relay, o espaço de trabalho é resolvido no host a quem os arquivos pertencem, e a conexão volta sozinha depois de uma queda: as sessões e terminais que estavam sendo vistos voltam a ser assinados a partir do cursor que cada fluxo mantém, em vez de reproduzir um atraso que o desktop nunca teve. Ferramentas do desktop também são retransmitidas para uma sessão remota, com uma recusa deliberada: uma ferramenta de plugin que precisa do espaço de trabalho ou do sistema de arquivos é recusada porque as duas máquinas não compartilham nenhum, e o motivo chega ao cliente em vez de ser engolido. Uma ferramenta que falha é uma ferramenta que falha, nunca um turno que falha.",
    "Quem pode agir sobre uma sessão agora é um fato que o host impõe, não um papel que quem chama possa alegar. As sessões carregam um dono, e uma operação endereçada a uma sessão é admitida uma única vez no caminho que todos os chamadores compartilham: passa quando o principal tem o papel owner ou é esse dono; uma sessão sem dono registrado é alcançada pelo papel owner, então toda sessão existente se comporta exatamente como antes. Duas falhas reais foram reproduzidas e fechadas no caminho: operações de turno e de aprovação resolviam sua sessão a partir de um índice em memória que inventava estado para qualquer id, e uma reconexão de terminal era autorizada contra a sessão que o chamador nomeava e não contra aquela a que o terminal pertence. O protocolo remoto não ganhou operação, parâmetro nem código de erro, e os dois resíduos que restam estão registrados como aceitos, não como fechados.",
    "As configurações não descrevem mais a mesma máquina duas vezes. Conexões e hosts remotos eram duas camadas da mesma coisa — onde o agente pode trabalhar e se o nosso runtime de host está rodando lá —, então agora é um cartão por máquina: um só fluxo de adição, uma exclusão que diz o que removeu e o estado da conexão ao vivo na mesma linha. A sincronização na nuvem saiu da navegação sem ser apagada. A página de mensagens é assunto próprio e informa três coisas que falham por três motivos diferentes — ativado, ainda falta configuração, gateway em execução —, cada uma derivada do estado salvo em vez de inferida das outras, e é isso que impede um canal de parecer saudável só porque o laço de um vizinho está vivo por acaso.",
    ],
  },
  {
    version: "0.20.0",
    date: "2026-10-10",
    highlights: [
    "O registro da biblioteca agora informa qual provedor produziu uma imagem, e não apenas qual modelo. Vários provedores podem atender o mesmo nome de modelo, então uma linha que dizia apenas \"gpt-image-1\" não podia dizer de qual assinatura veio a imagem que você estava vendo, e executá-la de novo era adivinhar. O provedor é registrado no momento em que a solicitação é aceita, que é quando ele realmente se conhece: uma solicitação recusada ou que falhou não registra provedor, porque nenhum foi resolvido naquele ponto. As linhas antigas permanecem intactas e mostram apenas o modelo, exatamente como antes.",
    "As linhas de imagem agora começam com uma cópia pequena da imagem, em vez de decodificar o arquivo em tamanho original. Escrever essa cópia no momento em que a imagem chega mantém o histórico leve: a linha carrega uma imagem de 64 pixels em vez de uma de vários megabytes, e abrir a biblioteca já não significa decodificar cada imagem em tamanho original. A cópia é escrita pelo mesmo processo que escreve a imagem, fica ao lado dela dentro da biblioteca, é removida junto com ela e é apenas decoração — uma linha sem cópia simplesmente recorre à própria imagem.",
    "As linhas de clipe agora mostram uma imagem, tirada do próprio clipe. Um clipe pronto não tinha nenhuma, porque nada colocava um quadro no disco — ainda que o aplicativo saiba decodificar um para reproduzi-lo. O quadro agora é capturado quando a renderização termina e guardado ao lado do clipe dentro da biblioteca, então percorrer o histórico diz qual é qual sem abrir nenhum deles. Um clipe sem quadro mantém a linha simples que sempre teve — sem imagem quebrada e sem espaço reservado.",
    ],
  },
  {
    version: "0.19.0",
    date: "2026-10-09",
    highlights: [
    "Um prompt de conversa pode ser salvo uma vez e reutilizado em qualquer lugar. Reescrever a mesma persona em cada conversa nova era o atrito, então o editor de prompts agora traz uma prateleira de prompts salvos: dê um nome ao texto que está sendo editado e depois escolha um da prateleira para preencher o editor, na conversa atual ou em uma nova. A prateleira não é, de propósito, um segundo escopo de persona: ela guarda o texto de origem no armazenamento chave-valor que o host já tem, aplicar um item preenche apenas o rascunho da caixa de diálogo, que depois é salvo como o prompt daquela conversa, e nada é aplicado sozinho a uma conversa.",
    "Uma instalação nova segue o tema do sistema em vez de abrir no escuro sobre uma área de trabalho clara. Sem preferência salva, a interface já seguia o sistema operacional, mas o objeto de configurações padrão do host entregava “dark”, então o fallback nunca era executado e o escuro era o que uma instalação nova obedecia. Agora o padrão pede “system”, e o primeiro quadro lê a preferência do próprio sistema em vez de fixar o escuro, de modo que uma área de trabalho clara não pisca mais o painel escuro antes de qualquer coisa ser salva. O escuro continua sendo a paleta sobre a qual a interface é desenhada; uma instalação que já salvou um tema fica intacta, que é o que um padrão significa.",
    "A biblioteca de mídia pode ser gerenciada, e um render que falha agora diz por quê. Cada linha do histórico carrega seu próprio controle de remoção, o cabeçalho da lista carrega limpar e abrir pasta, além de quantas entradas são mantidas em relação ao limite, e toda remoção é confirmada duas vezes e vai para a lixeira do sistema operacional em vez de apagar algo que foi pago. Uma execução que falhou ou foi cancelada registra seu código de erro e é lida como uma frase em vez de uma linha em branco, as linhas de imagem começam com uma miniatura de 32 px do primeiro resultado bem-sucedido, e nenhuma linha aponta mais uma prévia para um arquivo que nunca foi escrito.",
    "O rascunho de composição sobrevive a uma troca de página e a um reinício. O prompt e os parâmetros são trabalho do usuário, e descrever a mesma cena uma segunda vez porque uma troca de página a descartou era uma perda que o aplicativo escolheu aceitar: o estado agora vive no armazenamento local, junto do resto do estado puramente de interface, um registro bloqueado ou corrompido é lido como nenhum rascunho em vez de impedir a página de abrir, e as duas capacidades mantêm rascunhos separados, então trocar de aba nunca leva o prompt de um lado para o outro.",
    "Um vídeo concluído é reproduzido na página em que foi criado. A interface não consegue ler um caminho de arquivo, então a biblioteca é servida a ela por um esquema de recursos confinado: apenas um caminho relativo à raiz da biblioteca cruza a fronteira, cada requisição é resolvida segmento por segmento recusando `.` e `..` antes da junção, o caminho real é conferido de novo depois de encontrado para que um link colocado dentro da biblioteca não possa apontar de volta para fora, e faixas de bytes são respondidas para que a busca funcione. Os recursos de skin e de plugins mantêm seus próprios esquemas.",
    ],
  },
  {
    version: "0.18.1",
    date: "2026-10-08",
    highlights: [
    "A página do ambiente de mídia foi dividida entre a página e as subvisões que ela compõe, para voltar ao orçamento de módulos do repositório. A aparência e o comportamento não mudam.",
    "As especificações de geração de vídeo e do ambiente de mídia agora têm sua versão em chinês e constam no índice de especificações, então a verificação de documentação volta a passar.",
    "É um patch sobre a 0.18.0, que saiu com uma verificação de documentação falhando e uma página acima do orçamento. Os instaladores passam a ser gerados a partir desta versão.",
    ],
  },
  {
    version: "0.18.0",
    date: "2026-10-08",
    highlights: [
      "A bancada de mídia gera imagens e vídeos em uma única página, sem abrir uma conversa: escolha o modelo, peça até quatro resultados e execute.",
      "A resolução oferece uma opção inteligente que não envia tamanho algum, então o provedor não pode cobrar uma faixa maior do que a escolhida. Proporção e resolução são independentes, e cada uma pode voltar ao padrão do provedor.",
      "Cada resultado concluído é salvo na biblioteca de mídia do aplicativo: o histórico sobrevive a um reinício e o arquivo é seu — visualize, Salvar como…, ou mostre na pasta.",
      "Um servidor local compatível com OpenAI é marcado como local, e seus modelos aparecem para imagem e vídeo. O vídeo aceita um primeiro e um último quadro, até quatro clipes, até 15 segundos e resoluções de até 4K.",
    ],
  },
      {
        version: "0.17.3",
        date: "2026-10-07",
        highlights: [
          "Todo comando que a caixa de mensagem pode invocar recebe rótulo, não só as habilidades. Ao digitar `/compact`, um comando de plugin ou um comando de extensão, o rascunho ficava com texto comum e o histórico com um chip sem rótulo, então um comando que o agente realmente executaria parecia igual a uma frase escrita por você. Agora o token do rascunho, o chip do histórico e a linha do menu `/` mostram as mesmas três partes — um selo de tipo localizado, o título do comando e o `/name` exato — e cada tipo tem seu próprio tom, de modo que comando do app, de plugin, de extensão, habilidade e modelo se distinguem à primeira vista. Uma única tabela de rótulos alimenta as três superfícies, então o mesmo comando não pode ser rotulado de duas formas.",
          "As habilidades incluídas passam a usar o nosso nome: `pi-desktop/imagegen` e `pi-desktop/plugin-development` agora são `qianning/imagegen` e `qianning/plugin-development`. O id de uma habilidade também é o nome do comando e fica gravado nos turnos já enviados, então os dois continuam resolvendo: o catálogo lista apenas o atual e um id antigo vira alias de busca — um turno enviado antes da renomeação continua com o rótulo correto.",
          "Os comandos próprios são nomeados no idioma da interface em vez das strings em inglês do host: `/new`, `/compact`, `/agent-mode`, `/plan-mode` e `/goal-mode` mostram um título localizado, e sua categoria aparece como o `Sessão` / `Session` localizado. Um título que só repete o nome do comando é impresso uma vez, e o corpo expandido de um modelo, cujo texto é conteúdo de prompt e não um nome de comando, mantém o chip comum com quebra de linha.",
        ],
      },
      {
        version: "0.17.2",
        date: "2026-10-07",
        highlights: [
          "Uma skill invocada no meio de uma frase é uma skill. `继续/qn-novel-write` — sem espaço antes da barra — parecia texto comum, o menu de comandos não abria e o turno saía como prosa, porque o menu, o rascunho e a leitura no envio decidiam cada um o que conta como comando. Agora uma única regra responde a essa pergunta em toda parte: uma barra em qualquer ponto do rascunho é um comando, a pontuação chinesa e de largura total encerra a palavra anterior, uma URL (`https://…`), um caminho de unidade do Windows e um `@path` continuam texto comum, e um nome de skill mais longo ainda vence um prefixo mais curto. A skill invocada é desenhada no rascunho como seu próprio token — selo localizado, título da skill, o `/nome` exato — e marcada da mesma forma no histórico depois que o turno é enviado.",
          "Sair do aplicativo, e a pergunta feita ao fechar uma janela, não abrem mais uma caixa de mensagem nativa que não tem nada a ver com o produto. As duas perguntas agora são feitas à janela ativa e desenhadas com a superfície de diálogo do próprio produto — cartão arredondado, botão de confirmação na cor da marca, cancelar como padrão seguro — e o diálogo nativo continua como reserva sempre que nenhuma janela visível puder responder: sem janela, conteúdo destruído, uma sonda automatizada, janela oculta ou minimizada, envio falho ou vinte segundos de silêncio; nesse momento o cartão do aplicativo é recolhido, para que uma pergunta já assumida não seja respondida por um clique vazio. Só a janela principal pode resolver uma solicitação, então uma resposta antiga não pode fechar o aplicativo.",
          "Uma sessão que delegou apenas uma parte de um trabalho em série não fica mais parada esperando. A espera já era não bloqueante, mas o agente agia como se não fosse: parava até o delegado relatar, então um subagente de longa duração parecia uma sessão travada. As regras de delegação agora exigem que ele continue avançando o resto do pedido, que espere apenas onde o próximo passo depende de verdade desse relatório, e que verifique um subagente pela lista de tarefas em vez de bloquear esperando por ele.",
        ],
      },
      {
        version: "0.17.1",
        date: "2026-10-06",
        highlights: [
          "No Windows, uma execução de desenvolvimento agora se identifica com o próprio id de aplicativo, e não com o da versão instalada, então uma cópia do código não pode mais tomar o botão e o ícone do `QianNing Agent` na barra de tarefas.",
          "Versão de manutenção: o executor de testes do espaço de trabalho roda as suítes de todos os pacotes e informa todas as falhas em vez de parar na primeira, e as suítes de ciclo de vida de processos e de checkpoints em streaming esperam o estado real em vez de um orçamento de tempo fixo — assim uma máquina sob carga não informa mais falhas que não existem.",
        ],
      },
      {
        version: "0.17.0",
        date: "2026-10-06",
        highlights: [
          "O produto é `QianNing Agent` em todos os idiomas e regiões. `千凝` é a desenvolvedora — a pessoa, cujo pseudônimo é `QianNing` — e também nomeia duas funções que mantêm os seus: o companheiro de desktop `千凝狐` / `QianNing Fox` e o tema padrão `千凝主题`.",
          "O prompt integrado agora apresenta o agente como um agente de propósito geral que roda no seu próprio computador — ler e escrever arquivos, executar comandos, buscar páginas, trabalhar com documentos e dados — em vez de um agente de programação, e nunca como algo que vive dentro de outro aplicativo.",
          "Uma nova seção `## Scope` abre o prompt integrado para que o agente pare de restringir seu alcance à programação, e `## Following the codebase` agora só se aplica quando o trabalho realmente envolve uma base de código.",
          "`## Verification` pede a coisa real — executar, abrir o que você escreveu, ler o resultado de volta — em vez de tratar uma compilação ou um teste como a única prova aceitável.",
          "Os READMEs e a documentação em chinês nomeiam o produto `QianNing Agent` de forma consistente, e a lista de seções do prompt integrado foi corrigida de seis para sete.",
        ],
      },
      {
        version: "0.16.4",
        date: "2026-10-05",
        highlights: [
          "O prompt de sistema embutido agora se organiza em seis seções nomeadas — acordo de trabalho, tom e formatação, seguir o código, uso de ferramentas, segurança e verificação — em vez de um bloco plano de regras: as respostas começam pelo resultado, as referências ao código aparecem como `path/to/file.ts:42` e clicáveis, e o agente deve verificar com um comando real em vez de deduzir o sucesso de um diff.",
          "Toda sessão carrega a identidade do produto, seja com a persona embutida ou com uma personalizada: ao escrever em chinês o agente usa 千凝 e nunca translitera o nome latino, enquanto código, identificadores, comentários e mensagens de commit seguem em inglês.",
          "As ferramentas de capacidade do próprio host agora chegam ao modelo: `Computer` e `Connection` são espelhadas do catálogo do host antes de cada prompt, então o interruptor das Configurações vale para a próxima mensagem em vez da próxima sessão, e nos modos Plan e Goal elas continuam somente leitura.",
          "O cartão de Conexões nas Configurações ganhou uma linha de destinos que pula direto para a página de Conexões, e o interruptor de acesso do agente agora tem o nome do que realmente controla.",
          "Navegar pela raiz do projeto voltou a funcionar no Windows: a checagem de contenção fixava um separador `/` e por isso recusava todo subdiretório; agora segue o separador e as regras de maiúsculas da própria plataforma.",
        ],
      },
      {
        version: "0.16.3",
        date: "2026-10-05",
        highlights: [
          "Os destinos SSH salvos agora têm um editor de verdade: a página volta a rolar, o diálogo é opaco e as três formas de acesso — a configuração ssh do sistema, um arquivo de identidade ou uma senha salva — são oferecidas lado a lado.",
          "Um arquivo de identidade é escolhido por um diálogo nativo e o editor mostra apenas o nome: o caminho completo nunca aparece na tela, e um valor que traz material de chave é recusado antes de ser salvo.",
          "Os padrões da conexão já vêm preenchidos com os limites do próprio host (tempo limite de 60.000 ms, 256 KiB de saída, 64 KiB de fluxo), e um campo esvaziado volta ao padrão em vez de falhar ao salvar.",
          "A delegação mostra sua cara: a linha de Task marca o tempo decorrido e nomeia o modelo em que roda, e uma faixa acima do compositor lista cada subagente ainda em ação — clicar numa linha pula para o cartão dele.",
          "Quando o turno do agente principal termina enquanto subagentes ainda trabalham, seus relatórios concluídos são entregues automaticamente e o agente retoma (resume-after-idle).",
        ],
      },
  {
    version: "0.16.2",
    date: "2026-10-05",
    highlights: [
      "Destinos SSH salvos: aponte o app para um host, veja a chave do host antes que qualquer coisa seja enviada a ele e deixe o agente executar comandos lá — o agente nunca pode criar ou ampliar uma conexão, e todo comando que ele executa fica registrado em uma trilha de auditoria.",
      "O controle da área de trabalho chega desativado: ler a tela e mover o ponteiro continuam indisponíveis até você ativá-los nas Configurações, e cada um informa seu próprio código de erro quando a plataforma o recusa.",
      "A visão de uso lê seus gastos por projeto, por período do calendário e pelo que é esperado a seguir, e o orçamento de um mês agora pode ser limitado no mesmo painel.",
      "As ferramentas instaladas via MCP agora pedem aprovação antes de serem executadas, como as ferramentas de shell e de arquivos já fazem.",
      "No histórico do chat, uma resposta transmitida em stream não desloca mais o layout enquanto é renderizada, um prompt reenviado ou editado se concilia com o que já está na tela em vez de aparecer duas vezes, e as cópias de uma sessão se agrupam em uma única entrada.",
    ],
  },
  {
    version: "0.15.18",
    date: "2026-10-04",
    highlights: [
      "Menus e seletores que abrem a partir de um botão agora crescem a partir desse botão: os menus de ajustes, os de projetos e plugins, e os seletores de modelo e raciocínio do campo de texto surgem escalando a partir do canto mais próximo do controle que os abriu, onde quer que ele esteja na tela.",
      "Um toque não deixa mais um realce de hover grudado nele, e os controles compactos afundam levemente enquanto são pressionados e voltam suavemente ao soltar.",
      "Se o seu sistema pede movimento reduzido, o aplicativo agora respeita isso em todos os lugares: as últimas animações em laço — o brilho do mascote, o ponto e o indicador de gravação de voz, um piscar de aviso, os anéis de recarregamento e um interruptor ocupado — param em vez de redesenhar a cada quadro.",
      "Uma etapa da lista de primeiros passos agora assenta a sua marca com um pequeno halo, e uma lista concluída desaparece suavemente em vez de sumir.",
      "No tema escuro, a pílula de modo do campo de texto não parece mais um tom mais escura que o botão de ícone ao lado dela.",
    ],
  },
  {
    version: "0.15.17",
    date: "2026-10-04",
    highlights: [
      "No tema claro, o botão de enviar desativado agora aparece como desativado — antes ele era idêntico ao ativo, então não dava para saber se uma mensagem poderia ser enviada.",
      "A caixa de entrada agora se eleva e aprofunda a sombra enquanto você digita nela, nos temas claro e escuro; esse estado de foco nunca chegava à tela.",
      "A pílula de modo e os ícones da barra da caixa de entrada clareiam ao passar o mouse, nos dois temas, em vez de manter a tinta em repouso.",
      "Os gráficos de uso dão a cada série a sua própria cor e à legenda o total e a participação de cada uma, então entrada, saída e cache se distinguem num relance, e não pela espessura da linha.",
    ],
  },
  {
    version: "0.15.16",
    date: "2026-10-03",
    highlights: [
      "A visão Hoje da página de uso mostra o dia hora a hora em vez de um único ponto: uma curva sobre as suas horas ativas, valores no eixo, marca do pico e uma leitura que segue o ponteiro, além das contagens exatas de cada período.",
      "Quando um período tem apenas um trecho a desenhar, é mostrada a sua composição em vez de um quadro vazio com um ponto: entrada, saída, escrita e leitura de cache, cada um com a sua contagem e proporção.",
      "Uma resposta que para porque o limite de saída do modelo foi preenchido pelo raciocínio agora diz isso e aponta esse limite, em vez de sugerir uma nova tentativa que não pode mudar o resultado.",
    ],
  },

  {
    version: "0.15.15",
    date: "2026-10-03",
    highlights: [
      "Compilações de macOS voltam a poder verificar atualizações: a publicação agora inclui o único `latest-mac.yml` que o electron-updater pede em cada Mac e que as versões anteriores omitiam.",
      "Um Mac ainda no 0.15.14 precisa instalar esta versão manualmente uma vez; depois disso as atualizações chegam no app, como já acontece no Windows e no Linux.",
      "O aviso sobre atualizações nas Configurações agora só aparece em compilações de desenvolvimento e explica que não há nada a verificar, em vez de sugerir que o app publicado as desativou.",
    ],
  },

  {
    "version": "0.15.14",
    "date": "2026-10-03",
    "highlights": [
      "Em instalações com instalador, a atualização de software volta a funcionar: o app consulta em segundo plano as GitHub Releases deste repositório, baixa a próxima versão e a instala ao reiniciar.",
      "Cópias portáteis, ZIP e deb continuam apenas avisando e abrindo a página da versão; o método de atualização nas Configurações escolhe entre baixar e instalar ou apenas verificar.",
    ],
  },

  {
    "version": "0.15.13",
    "date": "2026-10-03",
    "highlights": [
      "«Testar conexão» agora verifica a mesma rota que um turno real usa, então um provedor cuja lista de modelos carrega mas cujas requisições de chat são recusadas não passa mais como aprovado.",
      "Quando um CDN ou WAF na frente do provedor responde com sua própria página de bloqueio, agora é reportado um bloqueio de borda em vez de culpar sua chave de API.",
    ],
  },

  {
    version: "0.15.12",
    date: "2026-10-02",
    highlights: [
      "Um turno que falha ou é interrompido mantém o texto, o raciocínio e os passos de ferramenta já transmitidos em vez de se recolher e parecer vazio, e seu cabeçalho indica interrupção.",
      "O status de nova tentativa mostra a espera restante durante o recuo e, ao terminar, informa a tentativa em andamento em vez de ficar em \"em 0s\".",
    ],
  },

  {
    "version": "0.15.11",
    "date": "2026-10-02",
    "highlights": [
      "Os links dentro das suas próprias mensagens agora podem ser selecionados e copiados.",
      "A janela pode ser reduzida para 800×560 e é sempre limitada ao tamanho da sua tela, mesmo em alta escala de exibição.",
      "Os caminhos de arquivo na transcrição do chat agora são resolvidos por completo, e um destino Read/Write/Edit ausente informa um erro claro de \"arquivo não encontrado\".",
    ],
  },

  {
    "version": "0.15.10",
    "date": "2026-09-28",
    "highlights": [
      "Os plugins do marketplace agora aparecem em ordem aleatória, em vez de alfabética.",
      "A seleção de modelo do campo de mensagem agora é um navegador de dois painéis com favoritos, recentes, filtros de recursos e busca entre provedores.",
      "Salve qualquer rascunho como prompt rápido, insira-o novamente com um clique acima do campo de mensagem e exporte ou importe sua biblioteca de prompts para compartilhá-la.",
      "Resuma uma conversa longa e inicie um novo chat a partir dela — o resumo é pré-preenchido no novo campo de mensagem para revisão, e o resumo de uma conversa de projeto permanece dentro desse projeto.",
    ],
  },

  {
    "version": "0.15.9",
    "date": "2026-09-27",
    "highlights": [
      "Remove os arquivos obsoletos de ajuda da primeira execução dos pacotes DMG e ZIP do macOS.",
    ],
  },

  {
    "version": "0.15.6",
    "date": "2026-09-23",
    "highlights": [
      "Ative a pesquisa nativa diretamente nos serviços DeepSeek, xAI e OpenAI existentes sem alterar as configurações de conexão salvas.",
      "Adiciona suporte a GPT-6 Astra, Sol e Luna aos catálogos de modelos da OpenAI e do ChatGPT/Codex.",
    ],
  },

  {
    "version": "0.15.5",
    "date": "2026-09-23",
    "highlights": [
      "Adiciona suporte a GPT-6 Astra, Sol e Luna aos catálogos de modelos da OpenAI e do ChatGPT/Codex.",
    ],
  },

  {
    "version": "0.15.2",
    "date": "2026-09-21",
    "highlights": [
      "Gere e edite imagens no chat, escolha um modelo de imagem e crie lotes com a skill imagegen integrada.",
      "Mantém a atividade das ferramentas alinhada à largura da conversa e acomoda rótulos longos corretamente.",
      "Preserva anexos de arquivos colados mesmo quando a colagem termina após a troca de sessão.",
      "Mantém o modelo padrão selecionado ao editar provedores e usa uma alternativa segura se ele for removido.",
      "Facilita a leitura, a navegação e a recuperação das seções expandidas de raciocínio e atividade das ferramentas.",
      "Melhora os layouts do Composer, os controles de raciocínio e a consistência dos temas em todo o espaço de trabalho.",
      "Adiciona em Settings uma opção para repetir tentativas diante de falhas de rede e erros temporários do provedor até obter sucesso.",
    ],
  },

  {
    "version": "0.15.1",
    "date": "2026-09-19",
    "highlights": [
      "Permite parear e gerenciar hosts remotos por SSH em Settings, incluindo login por senha, instalação e reconexão ao iniciar.",
      "Permite configurar o aprimoramento de prompts (modelo, template e raciocínio) no cartão de configurações de IA.",
      "Permite reordenar modelos selecionados por arraste e adiciona a opção de omitir o raciocínio, sem enviar substituição ao provedor.",
      "Permite redimensionar ou recolher a barra lateral e restaurar a largura padrão da barra lateral ou do painel com um clique duplo.",
      "Permite gerenciar projetos em um arquivo organizado por grupos, com inspetor, e importar cada tipo de seu próprio ambiente de trabalho.",
      "Permite buscar e importar em lote skills e servidores MCP de outras ferramentas de agente.",
      "Mantém o item da barra de menus do macOS como item de status nativo, com atalhos de sessão limitados na bandeja.",
      "Distribui versões oficiais do macOS assinadas e notarizadas, com atualizações no aplicativo.",
      "Instala pelo DMG assinado do macOS com dois ícones; a nota sobre abrir versões não assinadas fica apenas no ZIP.",
      "Abre Review somente quando solicitado e, ao abrir uma sessão, mostra o turno mais recente.",
      "Recupera filas de envio travadas e ignora origens de direcionamento falsificadas.",
    ],
  },

  {
    "version": "0.15.0",
    "date": "2026-09-17",
    "highlights": [
      "Permite reordenar, editar, bloquear e promover prompts na fila para que uma mensagem posterior seja executada em seguida.",
      "Clona um repositório Git pela janela de criação de projeto.",
      "Permite ajustar por arraste a largura do conteúdo da conversa dentro da coluna de chat.",
      "Exibe uma opção de nova tentativa quando a instalação de uma skill do mercado falha, em vez de deixar um botão inativo.",
      "Exibe provedores declarados por plugins como linhas nativas, incluindo chaves de API e agentes personalizados confiáveis.",
      "Adiciona aos plugins conexões em tempo real, atalhos globais, permissões de recursos e um canal oficial com cópias de segurança.",
      "Permite que plugins registrem variáveis e recursos de tema, além de um widget flutuante transparente.",
      "Exclui um projeto e as sessões pertencentes a ele após uma segunda confirmação.",
      "Fornece aos subagentes uma lista ordenada de modelos alternativos, permite retomar um subagente concluído pelo mesmo cartão Task e ativar os recursos integrados em Settings.",
      "Abre referências de arquivos nas linhas das ferramentas, mantém a posição de leitura ao expandir detalhes e exibe o realce de aprovação de Plan em uma placa opaca.",
    ],
  },

  {
    "version": "0.14.9",
    "date": "2026-09-17",
    "highlights": [
      "Permite reordenar, editar, bloquear e promover prompts na fila para que uma mensagem posterior seja executada em seguida.",
      "Clona um repositório Git pela janela de criação de projeto.",
      "Permite ajustar por arraste a largura do conteúdo da conversa dentro da coluna de chat.",
      "Exibe uma opção de nova tentativa quando a instalação de uma skill do mercado falha, em vez de deixar um botão inativo.",
      "Exibe provedores declarados por plugins como linhas nativas, incluindo chaves de API e agentes personalizados confiáveis.",
      "Adiciona aos plugins conexões em tempo real, atalhos globais, permissões de recursos e um canal oficial com cópias de segurança.",
      "Permite que plugins registrem variáveis e recursos de tema, além de um widget flutuante transparente.",
      "Exclui um projeto e as sessões pertencentes a ele após uma segunda confirmação.",
      "Fornece aos subagentes uma lista ordenada de modelos alternativos e permite ativar os recursos integrados em Settings.",
      "Abre referências de arquivos nas linhas das ferramentas, mantém a posição de leitura ao expandir detalhes e exibe o realce de aprovação de Plan em uma placa opaca.",
    ],
  },


  {
    "version": "0.14.8",
    "date": "2026-09-14",
    "highlights": [
      "Permite explorar e instalar servidores MCP do registro oficial e de fontes configuradas pelo usuário no mercado de MCP.",
      "Permite explorar e instalar skills de catálogos selecionados e do GitHub no mercado de Skills, com HTTPS público e limites de tamanho.",
      "Distribui a visualização de arquivos como plugin File Manager integrado e permite que um plugin incluído receba atualizações do marketplace.",
      "Adiciona um modo de pré-visualização do painel de trabalho, aumenta para 450 px a largura mínima da coluna de chat e prioriza MainChat no layout de três colunas.",
      "Descobre sessões independentes, envia mensagens de colaboração controladas pelo host e abre links de colaboração.",
      "Permite que subagentes herdem as ferramentas do agente principal, lista recursos integrados em Settings, adiciona um subagente de design de UI e exibe um estado distinto durante a criação.",
      "Permite direcionar um turno ativo com Alt+Enter e expandir arquivos de texto colados no Composer para editá-los.",
      "Reprojeta a criação de projetos com espaços de trabalho de várias pastas, memória do projeto e um editor visual de memória.",
      "Instala dependências e skills declaradas por pacotes pi importados, sob os limites de segurança controlados pelo host.",
      "Adiciona chips predefinidos para a janela de contexto e a saída máxima do modelo, mostra intervalos de linhas de Read nos chips de ferramentas e mantém o contexto recuperável após uma compactação malsucedida.",
    ],
  },
  {
    "version": "0.14.6",
    "date": "2026-09-10",
    "highlights": [
      "Avisa quando esta versão é mais antiga que os dados locais ou quando a versão Intel está sendo executada em um Mac com Apple Silicon, em vez de falhar silenciosamente.",
      "Adiciona um plano de controle MCP local para o desktop; plugins revisados só controlam o computador após consentimento nativo.",
      "Adiciona templates predefinidos para subagentes, um seletor de modelos limitado ao provedor e o nível de raciocínio efetivo nos cartões de delegação.",
      "Permite definir aliases para modelos configurados, copiar IDs de modelo e priorizar a API própria do modelo sobre o padrão do provedor.",
      "Substitui a correspondência textual do Edit por operações ancoradas em linhas, com orientações de recuperação específicas para cada erro.",
      "Tenta novamente as chamadas aos provedores até dez vezes, com contagem regressiva visível, e recupera turnos autônomos que só registraram eventos de progresso.",
      "Reprojeta o instalador do macOS, adiciona um executável portátil para Windows e um pacote RPM para Linux, e restaura os ícones da bandeja e do dock do GNOME.",
      "Permite copiar IDs de conversa e abrir pastas de sessão pela barra lateral, com dicas localizadas para ações somente com ícones.",
      "Mostra o status dos processos em tempo real e os intervalos de inatividade na linha de atividade, e adiciona um controle do painel de trabalho fixo à janela de visualização.",
      "Aplica as regras de exclusão do espaço de trabalho, resolve links simbólicos quebrados e verifica novamente a saída de rede dos plugins a cada redirecionamento.",
      "Respeita as regras de bypass do proxy, preserva caracteres colados da área de uso privado e carrega prévias de arquivos sem bloquear o Composer.",
    ],
  },
  {
    "version": "0.14.5",
    "date": "2026-09-09",
    "highlights": [
      "Identifica cada DMG e ZIP do macOS com sua arquitetura nativa, arm64 ou x64.",
    ]
  },
  {
    "version": "0.14.4",
    "date": "2026-09-09",
    "highlights": [
      "Adiciona leituras por intervalo, com limites para arquivos grandes, e concessões de acesso a arquivos para plugins vinculadas a gestos reais de arrastar e soltar.",
      "Torna explícitas e opcionais a assinatura e a notarização no macOS, com instruções para abrir compilações não assinadas confiáveis.",
    ]
  },
  {
    "version": "0.14.3",
    "date": "2026-09-09",
    "highlights": [
      "Identifica claramente os downloads Intel para macOS, deixando explícita a arquitetura do instalador.",
    ]
  },
  {
    "version": "0.14.2",
    "date": "2026-09-08",
    "highlights": [
      "Adiciona um inspetor de uso de contexto que acompanha o modelo selecionado e mostra orientações de compactação.",
      "Melhora a configuração de provedores e modelos com seleção pesquisável, ações em lote e erros de busca mais claros.",
      "Resume automaticamente os títulos das sessões e permite renomear projetos, mantendo os nomes após reiniciar.",
      "Aprimora o painel lateral de subagentes com status em tempo real, cartões de tarefa compactos, identidade do modelo e navegação até a saída mais recente.",
      "Envia notificações nativas para perguntas interativas e aprovações, sem colocar conclusões rotineiras na caixa de entrada.",
      "Adiciona localização da interface em coreano e aprimora as configurações localizadas, o histórico da área de transferência e o tratamento seguro de links.",
    ]
  },
  {
    "version": "0.14.1",
    "date": "2026-09-08",
    "highlights": [
      "Faz a delegação de subagentes herdar o modelo principal quando nenhum modelo de delegação estiver configurado.",
      "Evita que IDs do modelo principal repetidos sejam rejeitados por engano como modelos de delegação indisponíveis.",
    ]
  },
  {
    "version": "0.14.0",
    "date": "2026-09-08",
    "highlights": [
      "Permite configurar proxies HTTP de saída por provedor, com validação e tratamento claro de credenciais SOCKS4 não compatíveis.",
      "Importa perfis de provedores e configurações de modelos do CC Switch e de repositórios locais de agentes.",
      "Adiciona cabeçalhos HTTP personalizados e configurações de User-Agent por provedor, além de uma predefinição MiniMax e erros de busca de modelos mais claros.",
      "Anexa arquivos pelo seletor unificado, com cópias no diretório temporário da sessão e suporte a imagens em linha.",
      "Adiciona interfaces em chinês tradicional, alemão, espanhol e francês, além de configurações pesquisáveis de aparência e provedores.",
      "Ajusta de forma consistente os tamanhos de fonte de leitura, a tipografia e os ícones, e mostra o modelo de subagente selecionado nos cartões de delegação.",
    ]
  },
  {
    "version": "0.13.11",
    "date": "2026-09-07",
    "highlights": [
      "Permite que plugins listem modelos, leiam o contexto de sessões em andamento e solicitem ao host a geração de conclusões, sem receber credenciais.",
    ]
  },
  {
    "version": "0.13.10",
    "date": "2026-09-07",
    "highlights": [
      "Pede confirmação antes de sair (Cmd+Q, bandeja ou menu) para evitar a perda acidental de dados.",
    ]
  },
  {
    "version": "0.13.9",
    "date": "2026-09-06",
    "highlights": [
      "Atualiza a versão para a infraestrutura de lançamento.",
    ]
  },
  {
    "version": "0.13.8",
    "date": "2026-09-06",
    "highlights": [
      "Permite buscar e pré-visualizar arquivos do projeto, inclusive imagens, e abri-los com o aplicativo padrão em uma página de visualização dedicada.",
      "Executa o navegador do painel de trabalho como plugin integrado, com o mesmo isolamento das outras visualizações de plugins.",
      "Mantém os chips de arquivos @ após pressionar Enter e pulsa o chip de modo durante o planejamento.",
      "Abre somente links http(s) e mailto do chat, dos plugins e das pré-visualizações.",
    ]
  },
  {
    "version": "0.13.7",
    "date": "2026-09-06",
    "highlights": [
      "Preserva as respostas concluídas da IA após reiniciar, em vez de mostrar apenas as mensagens do usuário.",
      "Mantém os subagentes em segundo plano em execução até que você ou o agente principal os interrompa.",
      "Permite que o agente escolha um tempo limite de Bash de até seis horas, evitando encerrar tarefas longas após 60 segundos.",
    ]
  },
  {
    "version": "0.13.6",
    "date": "2026-09-06",
    "highlights": [
      "Mantém as mensagens do usuário com arquivos colados proporcionais ao conteúdo, em vez de esticá-las por toda a conversa.",
    ]
  },
  {
    "version": "0.13.5",
    "date": "2026-09-06",
    "highlights": [
      "Remove o intermediário A2A e as ferramentas de conversa entre pares.",
      "Corrige testes do runtime do agente que falharam após a remoção do A2A.",
    ]
  },
  {
    "version": "0.13.4",
    "date": "2026-09-05",
    "highlights": [
      "Adiciona o turco e um seletor de idioma pesquisável em Settings → General.",
      "Transforma o tema em um seletor pesquisável, como o de idioma, incluindo temas de plugins.",
      "Simplifica a lista de serviços ao adicionar provedores, inclui Xiaomi, Zhipu e Z.AI, e torna a lista pesquisável.",
      "Permite relatar um problema em Settings → Info com a versão e o sistema operacional já preenchidos.",
      "Mantém os turnos da conversa em ordem cronológica quando a transcrição ao vivo é mesclada.",
    ]
  },
  {
    "version": "0.13.3",
    "date": "2026-09-05",
    "highlights": [
      "Abre New Task imediatamente em um destino vazio, sem manter a transcrição anterior na tela.",
      "Considera completa uma janela Read preenchida e mantém o chip de truncamento apenas para cortes reais.",
      "Preserva os turnos posteriores da conversa ao alternar entre variantes regeneradas, em vez de restaurar um arquivo desatualizado.",
    ]
  },
  {
    "version": "0.13.2",
    "date": "2026-09-05",
    "highlights": [
      "Preserva rascunhos não enviados do Composer, inclusive chips de arquivos, quando o campo de entrada é recriado ou a janela fica oculta.",
      "Inicia novas sessões no nível de raciocínio padrão vinculado ao modelo, em vez de sempre usar o nível mais alto.",
      "Mantém as execuções expandidas de subagentes roladas até a saída mais recente e oferece um controle para voltar a ela após rolar para cima.",
      "Mantém disponível o menu de nível de raciocínio ao fixar um nível durante um turno em andamento.",
      "Mantém os campos para adicionar provedores totalmente visíveis e em foco em janelas estreitas.",
      "Alinha a tela de inicialização do macOS ao vidro da barra lateral, evitando que a janela mostre um painel opaco por um instante.",
    ]
  },
  {
    "version": "0.13.1",
    "date": "2026-09-05",
    "highlights": [
      "Insere chips de anexos indivisíveis na linha de entrada do Composer, com altura padrão de três linhas.",
      "Cria pontos de controle das respostas em streaming para que sobrevivam ao encerramento, à perda do sidecar e ao comando Stop, sem reescrever a transcrição.",
      "Oculta conclusões bem-sucedidas da caixa de entrada de notificações.",
      "Remove bordas e divisórias no fluxo e mostra as barras de rolagem somente ao passar o cursor ou durante a rolagem.",
      "Exibe mascotes GIF claros e escuros na tela inicial vazia.",
    ]
  },
  {
    "version": "0.13.0",
    "date": "2026-09-04",
    "highlights": [
      "Adiciona um cartão flutuante às linhas de sessão da barra lateral, mostrando espaço de trabalho, branch e horário da atualização.",
      "Aplica à barra lateral do macOS o material vibrante sob a janela, aprofundando o efeito de vidro.",
      "Remove a linha de junção da barra lateral do macOS, criando uma borda de vidro sem emendas.",
      "Exibe mascotes acenando em animações de oito quadros específicas para cada tema na tela inicial vazia.",
      "Corrige uma falha da barra lateral na primeira renderização, causada por uma variável referenciada antes da definição.",
    ]
  },
  {
    "version": "0.12.4",
    "date": "2026-09-04",
    "highlights": [
      "Mantém o painel de trabalho à direita dentro da janela do aplicativo, permitindo que MainChat se reorganize como a barra lateral esquerda.",
      "Permite redimensionar o painel de trabalho pelo divisor interno com o mouse ou o teclado, sem ultrapassar os limites da janela.",
      "Elimina leituras duplicadas de transcrições paginadas durante a troca de sessão, tornando a navegação mais fluida.",
      "Adiciona um acabamento nativo à superfície da barra lateral do macOS sem alterar seu comportamento de layout.",
    ]
  },
  {
    "version": "0.12.3",
    "date": "2026-09-03",
    "highlights": [
      "Mostra o uso de contexto em relação à janela de contexto publicada para o modelo selecionado.",
      "Mantém consistentes os limites de contexto específicos do modelo nas configurações do provedor, no Composer e no runtime.",
      "Mantém estáveis as orientações contextuais do Composer ao trocar de modelo e durante turnos ativos.",
    ]
  },
  {
    "version": "0.12.2",
    "date": "2026-09-03",
    "highlights": [
      "Corrige a exibição da linha da mensagem do usuário antes da conclusão da ida e volta ao host.",
      "Limpa o rascunho do prompt antes do envio para evitar conteúdo desatualizado.",
      "Exibe transcrições longas sob uma sobreposição de esqueleto para tornar a renderização mais suave.",
    ]
  },
  {
    "version": "0.12.1",
    "date": "2026-09-03",
    "highlights": [
      "Mantém disponíveis os modelos habilitados para delegação de subagentes após salvar as configurações do provedor e reiniciar o aplicativo.",
      "Mantém visíveis as respostas em andamento ao reabrir sessões.",
    ]
  },
  {
    "version": "0.12.0",
    "date": "2026-09-02",
    "highlights": [
      "Coordena subagentes simultâneos pelo protocolo Agent2Agent (A2A): descobre pares em execução como Agent Cards, troca tarefas duráveis e mensagens tipadas, e transmite atualizações das tarefas, substituindo as antigas mensagens entre pares no mesmo processo.",
    ]
  },
  {
    "version": "0.11.4",
    "date": "2026-09-01",
    "highlights": [
      "Publica instaladores nativos DMG e ZIP para Macs Intel junto com as versões para Apple Silicon.",
      "Mantém unificados os canais de atualização do macOS nas duas arquiteturas nativas.",
    ]
  },
  {
    "version": "0.11.3",
    "date": "2026-08-31",
    "highlights": [
      "Atribui a cada subagente seu próprio modelo do catálogo de delegação ou permite herdar o modelo escolhido para a conversa principal.",
      "Permite que subagentes simultâneos troquem mensagens entre si em conversas encadeadas e filtradas por tópico.",
      "Realiza mesas-redondas estruturadas em que vários subagentes debatem um tópico em rodadas e resumem o resultado.",
      "Harmoniza os controles de configuração de modelos — caixa de seleção de delegação, seção de modelo personalizado e tamanhos de fonte — em todos os painéis.",
      "Substitui o texto de dica da delegação por uma dica de ferramenta mais clara com ícone.",
    ]
  },
  {
    "version": "0.11.2",
    "date": "2026-08-31",
    "highlights": [
      "Permite alternar entre conversas recentes sem que a área de chat pisque: cada conversa mantém seu próprio painel e reaparece exatamente como foi deixada, inclusive na posição de rolagem.",
      "Ao voltar a uma conversa que foi rolada para cima, retorna ao mesmo ponto; sessões abertas pela primeira vez continuam começando no turno mais recente.",
      "Permite continuar lendo a conversa atual enquanto outra carrega, sem escurecer a transcrição.",
      "Permite tentar novamente um prompt editado mesmo quando o texto não foi alterado.",
      "Mantém o trabalho na tarefa atual após uma compactação automática do contexto, em vez de o agente retomar uma solicitação antiga.",
    ]
  },
  {
    "version": "0.11.0",
    "date": "2026-08-30",
    "highlights": [
      "Configura um provedor em um único formulário guiado por descoberta, que consulta o serviço de IA sobre seus próprios modelos antes de recorrer ao catálogo integrado.",
      "Permite escolher um modelo em uma lista pesquisável com indicadores de recursos e tamanho do contexto, obtidos do catálogo models.dev.",
      "Permite substituir os recursos de anexos e o nível de raciocínio padrão por vínculo de modelo, exibindo apenas os níveis publicados pelo modelo.",
      "Apresenta uma delegação individual de subagente em seu próprio cartão, com etapas do ciclo de vida, e permite rolar a execução expandida sem alongar a transcrição.",
      "Mantém a estrutura da conversa acessível enquanto o histórico carrega e mostra uma estrutura de carregamento em vez de uma lista vazia durante o carregamento das sessões.",
      "Permite colar um grande bloco de texto no Composer e transferi-lo para um arquivo da sessão, sem que a reorganização do layout bloqueie a digitação.",
      "Mantém a janela no local onde foi solta ao arrastá-la entre monitores e reserva a faixa da barra de título nas páginas de destino do macOS.",
      "Evita perder turnos quando chamadas das ferramentas de arquivo ou pesquisa são rejeitadas e quando o tempo limite de um comando é definido em milissegundos.",
    ]
  },
  {
    "version": "0.10.9",
    "date": "2026-08-28",
    "highlights": [
      "Gerencia skills, subagentes e servidores MCP em um único painel de recursos em Settings, com filtros por nível, pesquisa e remoção confirmada.",
      "Mantém o painel de recursos e a faixa superior de Settings legíveis nos dois temas, com barra de ferramentas e controles de estado vazio no tamanho correto.",
      "Mantém a fluidez de conversas longas ao rolar, trocar de sessão e passar o cursor sobre o minimapa, sem saltos na transcrição.",
      "Carrega todas as linhas de transcrição gravadas por versões anteriores, em vez de exibir sessões antigas vazias.",
      "Trunca a transcrição na mensagem escolhida ao regenerar ou reenviar uma edição e sempre lista sessões bifurcadas na barra lateral.",
      "Determina se um subagente está ativo com base em qualquer resposta, limita os turnos de cada subagente integrado e informa que uma espera expirada ainda está em execução, em vez de marcar falha.",
      "Repete tentativas após uma falha temporária do provedor até quatro vezes, com esperas de 1/2/4/8 segundos e um orçamento compartilhado por turno, e informa a tentativa real durante a transmissão.",
    ]
  },
  {
    "version": "0.10.8",
    "date": "2026-08-26",
    "highlights": [
      "Mantém os controles nativos de janela do Windows isolados das ações do painel em toda a interface sem moldura.",
      "Cria espaços de trabalho temporários e isolados para chats temporários, mantendo seus arquivos separados dos projetos.",
      "Restaura o aprimoramento de prompts no lançador de comandos com um ícone de modelo de bot mais claro.",
      "Exibe as barras de rolagem da barra lateral ao passar o cursor e as mantém discretas quando inativas.",
    ]
  },
  {
    "version": "0.10.7",
    "date": "2026-08-25",
    "highlights": [
      "Mantém os controles de envio e parada do Composer no mesmo espaço fixo, alinhando rascunhos e turnos em execução.",
      "Mantém o aprimoramento de prompts disponível no lançador de comandos, sem um ícone separado na barra de ferramentas.",
      "Deixa as barras de rolagem da barra lateral mais discretas quando inativas, mas fáceis de encontrar durante a navegação.",
    ]
  },
  {
    "version": "0.10.6",
    "date": "2026-08-25",
    "highlights": [
      "Mostra os recursos de Thinking do modelo exato selecionado no Composer, mesmo antes da criação de uma nova sessão.",
      "Inicia novas sessões no nível mais alto publicado pelo modelo de raciocínio selecionado.",
    ]
  },
  {
    "version": "0.10.5",
    "date": "2026-08-25",
    "highlights": [
      "Mantém os controles de janela do Windows isolados das ações do painel em toda a interface sem moldura.",
      "Abre de forma confiável pastas e arquivos de projetos no Windows, inclusive caminhos com o prefixo de comprimento estendido.",
      "Permite editar arquivos CRLF sem alterar o estilo original de fim de linha.",
    ]
  },
  {
    "version": "0.10.4",
    "date": "2026-08-25",
    "highlights": [
      "Exibe apenas modelos de provedores configurados no seletor de conversa e mantém os modelos salvos disponíveis quando a descoberta não funciona.",
      "Mantém opaca a faixa de controles da janela sem moldura, impedindo que o conteúdo da página apareça por trás dos controles nativos.",
      "Mantém estável a largura do chat com o painel de trabalho aberto e restaura os limites da janela somente de chat quando ele é recolhido.",
    ]
  },
  {
    "version": "0.10.3",
    "date": "2026-08-25",
    "highlights": [
      "Melhora o recurso de aprimoramento de prompt em uma única etapa, preservando o rascunho atual e as referências a arquivos.",
      "Mantém as ações de envio e parada do Composer alinhadas ao rascunho visível e à sessão em execução.",
      "Preserva os metadados de delegação em segundo plano entre turnos TaskWait e recargas do renderizador.",
      "Mantém o histórico e a transcrição de sessões derivadas disponíveis imediatamente após a ramificação.",
    ]
  },
  {
    "version": "0.10.2",
    "date": "2026-08-24",
    "highlights": [
      "Mantém o conteúdo do chat e o Composer centralizados de forma confortável quando a barra lateral está recolhida.",
      "Prepara anexos de imagem grandes sem carregar o arquivo inteiro na memória, inclusive ao reproduzir o histórico.",
    ]
  },
  {
    "version": "0.10.1",
    "date": "2026-08-24",
    "highlights": [
      "Enfileira prompts enviados enquanto uma execução está ativa e os entrega em ordem sem perder o rascunho atual.",
      "Limita subagentes em segundo plano com tempos máximos de inatividade e duração total, e mostra quando uma delegação excede o tempo limite.",
      "Carrega históricos longos de sessões em páginas limitadas e busca mensagens anteriores conforme você rola para cima.",
    ]
  },
  {
    "version": "0.10.0",
    "date": "2026-08-21",
    "highlights": [
      "Permite configurar vários modelos por provedor e alternar entre eles diretamente no Composer.",
      "Gerencia os recursos do agente em um painel de configurações reprojetado, com menus e blocos de escopo mais claros.",
      "Expõe o histórico da área de transferência do host aos plugins como um novo recurso.",
      "Mantém sessões vazias de forma persistente para que possam ser exibidas e reutilizadas após reiniciar o aplicativo.",
      "Facilita o uso do seletor de modelos com uma hierarquia de provedores mais clara e rolagem estável.",
      "Sempre informa a contagem total de linhas nos resultados do Read, permitindo paginar arquivos grandes de forma confiável.",
      "Recupera transmissões limitadas por taxa com mais confiabilidade entre novas tentativas.",
      "Revela no gerenciador de arquivos os arquivos selecionados ao abri-los pelo painel Files.",
    ]
  },
  {
    "version": "0.9.1",
    "date": "2026-08-20",
    "highlights": [
      "Diferencia os ícones de projetos fixados para facilitar o reconhecimento na barra lateral.",
      "Evita que a atividade do subagente permaneça em Running após a conclusão.",
      "Alinha páginas e painéis de plugins ao restante da interface do aplicativo.",
      "Reduz a latência de digitação e envio no Composer.",
      "Torna a rolagem de transcrições longas mais suave e evita flashes ao trocar de sessão.",
      "Restaura a linha de apoio da tela inicial vazia e o layout do Composer alinhado à parte inferior.",
    ]
  },
  {
    "version": "0.9.0",
    "date": "2026-08-20",
    "highlights": [
      "Permite explorar arquivos do projeto no painel Files integrado e abri-los com o aplicativo padrão do sistema operacional.",
      "Adiciona ao painel de trabalho visualizações fornecidas por plugins e isoladas, mantendo visíveis a origem no marketplace e o status de versões retiradas.",
      "Remove o terminal interativo integrado, mantendo a saída do Bash na conversa e os shells interativos no terminal externo.",
      "Repete tentativas no próprio turno diante dos limites de taxa do provedor, sem duplicar mensagens do assistente, e oferece Continuar quando o orçamento de novas tentativas se esgota.",
      "Usa um resumo compacto do contexto para ver rapidamente o uso do modelo, das ferramentas, do cache e da compactação.",
      "Apresenta os cinco comandos principais de sessão com dicas localizadas de comandos de barra no Composer.",
      "Mantém alinhados os Composers da tela inicial e da conversa, enquanto as boas-vindas e as dicas de comandos alternam suavemente.",
    ]
  },
  {
    "version": "0.8.1",
    "date": "2026-08-19",
    "highlights": [
      "Permite entrar em várias contas de provedores e escolher qual conta usar para cada provedor.",
      "Usa os recursos de cada modelo para decidir quando há suporte a anexos de imagem.",
      "Permite escolher no Composer o nível de esforço de raciocínio para modelos que oferecem esse recurso.",
      "Mantém uma única instância do QianNing Agent por diretório de dados para evitar conflitos entre sessões.",
      "Organiza Settings em grupos mais claros e simplifica o gerenciamento de contas de provedores.",
      "Mantém os subagentes integrados alinhados ao modo de permissão da conversa principal.",
    ]
  },
  {
    "version": "0.8.0",
    "date": "2026-08-17",
    "highlights": [
      "Permite delegar tarefas a subagentes em segundo plano e aguardar os resultados sem bloquear a conversa.",
      "Aumenta para 10 o limite de subagentes em execução e aplica às tarefas delegadas o escopo de permissões de cada agente.",
      "Adiciona subagentes integrados de exploração e correção para tarefas comuns em segundo plano.",
      "Pergunta uma vez se fechar a janela deve minimizá-la para a bandeja ou encerrar o aplicativo e, em seguida, lembra a escolha.",
      "Permite que os painéis de plugins acompanhem o idioma e o modo de cor do aplicativo.",
      "Repete, no mesmo turno, tentativas após erros de limite de taxa durante a transmissão, em vez de interromper a resposta.",
      "Recupera execuções aprovadas de Plan após uma interrupção do sidecar.",
      "Evita que avisos de falha do sidecar interrompam uma janela que já foi fechada.",
    ]
  },
  {
    "version": "0.7.0",
    "date": "2026-08-15",
    "highlights": [
      "Restringe o acesso dos plugins aos arquivos dentro do escopo declarado por cada um e envia arquivos excluídos para a lixeira, facilitando a recuperação.",
      "Mostra o escopo de arquivos declarado por cada plugin junto às permissões.",
      "Limita as solicitações de rede dos plugins à lista de domínios permitidos declarada por cada um.",
      "Encaminha canais desconhecidos dos painéis de plugins para o próprio plugin, mantendo integrações mais avançadas em funcionamento.",
      "Elimina a oscilação da barra lateral ao recolhê-la.",
      "Ancora as edições do agente a linhas específicas para que uma edição interrompida seja recuperada corretamente, em vez de encerrar o turno sem aviso.",
      "Harmoniza a hierarquia tipográfica dos cartões para uma interface mais consistente.",
      "Atualiza o shell do desktop e o runtime do agente para as versões mais recentes do Electron e do pi.",
    ]
  },
  {
    "version": "0.6.0",
    "date": "2026-08-14",
    "highlights": [
      "Abre o inspetor de uso de contexto ao clicar, mostrando as estatísticas de tokens e cache.",
      "Alterna a visibilidade do painel de trabalho por um novo atalho de teclado.",
      "Mantém os rascunhos de novas tarefas fora do histórico até o envio da primeira mensagem.",
      "Adiciona um seletor global de fontes personalizadas e inclui fontes OFL para personalizar a tipografia.",
      "Lembra os plugins usados recentemente no lançador para agilizar o acesso.",
      "Adiciona ao menu de contexto a opção de copiar o caminho da sessão para o modo de desenvolvedor.",
      "Corrige problemas de corte no seletor de fontes e na restauração da fonte padrão do sistema.",
      "Mantém o QianNing Agent no Dock do macOS e no Cmd+Tab após fechar a janela.",
      "Mantém a transcrição do chat na posição mais recente quando o Composer é recolhido após o envio.",
      "Adiciona ao painel de trabalho um estado vazio real, com orientações mais claras.",
    ]
  },
  {
    "version": "0.5.11",
    "date": "2026-08-13",
    "highlights": [
      "Adiciona disponibilidade offline e atualização de metadados ao marketplace de plugins.",
      "Armazena em cache os rascunhos do Composer por conversa para recuperar sessões mais rapidamente.",
      "Localiza os títulos dos painéis de plugins e adapta o acabamento da janela do painel.",
      "Corrige a cor principal do mascote em superfícies escuras.",
      "Reduz a latência do atalho do lançador no macOS para agilizar as interações.",
    ]
  },
  {
    "version": "0.5.10",
    "date": "2026-08-13",
    "highlights": [
      "Aprimora o acabamento da janela do painel de plugins e as áreas seguras, mantendo o conteúdo longe dos controles nativos.",
      "Aprimora a hierarquia da página Plugins e reduz o texto de apresentação para deixar o fluxo de extensões mais claro.",
      "Usa o ícone de modelo de bandeja correto do macOS para uma aparência mais nítida na barra de menus.",
    ]
  },
  {
    "version": "0.5.9",
    "date": "2026-08-13",
    "highlights": [
      "Faz o modo Goal usar o gerenciamento automático de permissões para um fluxo de trabalho mais consistente.",
      "Prepara antecipadamente o lançador global de plugins para abri-lo mais rápido, mesmo quando outra aplicação está em foco.",
      "Fornece aos painéis de plugins janelas com acabamento nativo e controles confiáveis para minimizar, maximizar e fechar.",
      "Atualiza o site de documentação bilíngue com guias e especificações completos em inglês e chinês simplificado.",
    ]
  },
  {
    "version": "0.5.8",
    "date": "2026-08-12",
    "highlights": [
      "Restaura o lançador global de plugins do Windows com Alt+Space, mesmo quando outra aplicação está em foco.",
      "Mantém o QianNing Agent disponível na bandeja do sistema quando minimizado no macOS, Windows e Linux.",
      "Melhora a legibilidade dos menus de seleção nativos nos temas claro e escuro.",
    ]
  },
  {
    "version": "0.5.7",
    "date": "2026-08-12",
    "highlights": [
      "Adiciona perguntas asktool com fluxos de seleção única ou múltipla, respostas personalizadas, opção de pular e recusar.",
      "Mantém visível o progresso de perguntas múltiplas, com indicadores de respostas dadas, pendentes e ignoradas.",
      "Coloca perguntas interativas na mesma área de aprovação do Composer usada pelas aprovações de Plan e Goal.",
      "Simplifica os cartões de aprovação e lembra o modo escolhido para a próxima solicitação.",
    ]
  },
  {
    "version": "0.5.6",
    "date": "2026-08-11",
    "highlights": [
      "Abre plugins instalados pelo lançador global de teclado sem sair do espaço de trabalho atual.",
      "Recolhe os detalhes expandidos de raciocínio, ferramentas e subagentes para facilitar a leitura de conversas longas.",
      "Mantém as configurações de tarefas disponíveis durante turnos ativos e mostra a taxa de processamento após a parada.",
      "Aprimora a hierarquia dos cantos em toda a interface para agrupar elementos visuais com mais clareza.",
    ]
  },
  {
    "version": "0.5.5",
    "date": "2026-08-11",
    "highlights": [
      "Exibe subagentes paralelos e suas relações de tarefas diretamente na conversa.",
      "Mantém compactas as referências a arquivos colados e restaura seus chips após interromper um turno.",
      "Mantém os controles de modo disponíveis durante a criação da sessão e a transcrição fixada após o envio.",
      "Melhora a recuperação quando ferramentas nativas recebem um caminho de arquivo incorreto.",
      "Aprimora as ações no rodapé da barra lateral e os links com quebra de linha nas mensagens do usuário.",
    ]
  },
  {
    "version": "0.5.4",
    "date": "2026-08-08",
    "highlights": [
      "Aprimora o mascote da tela inicial vazia com mudanças de pose mais lentas durante a inatividade e reprodução contínua ao passar o cursor.",
    ]
  },
  {
    "version": "0.5.0",
    "date": "2026-08-07",
    "highlights": [
      "Executa subagentes limitados por uma ferramenta Task, com agentes definidos pelo usuário, modelos fixados, atribuição e persistência de sessão.",
      "Gerencia subagentes em Extensions, com recarga do registro e status somente leitura mais claro.",
      "Prepara e instala pontos de controle de contexto durante períodos de inatividade, preservando o histórico da transcrição e exibindo linhas de compactação e avisos.",
      "Adiciona o modo Goal como segundo modo de contrato e preserva referências a arquivos colados ao usar comandos de modo.",
      "Restaura painéis de subagentes e painéis controlados pelo host quando ele se reconecta, com diagnósticos menos ruidosos para encerramentos rotineiros.",
      "Aprimora o painel de trabalho e as superfícies de extensão com metadados, controles e contraste no tema escuro mais claros.",
    ]
  },
  {
    "version": "0.4.3",
    "date": "2026-08-05",
    "highlights": [
      "Conclui o fluxo do Plan exclusivo do modo Agent, com pontos de controle Markdown persistentes, aprovação e execução em fila.",
      "Adiciona servidores MCP e Skills com escopo de projeto, controlados por uma única opção de escopo em Extensions.",
      "Reforça as permissões de caminhos externos e o escopo da pesquisa nativa em todos os espaços de trabalho.",
      "Fecha as áreas de aprovação do Plan após a resolução e faz com que os comandos de resolução e modo troquem a sessão ativa.",
      "Compacta conversas longas automaticamente: preserva todas as mensagens na transcrição, marca cada compactação e avisa para que você decida se deseja iniciar uma nova sessão.",
    ]
  },
  {
    "version": "0.4.2",
    "date": "2026-08-03",
    "highlights": [
      "Mostra a taxa de acerto do cache de contexto no cabeçalho da transcrição do chat, para maior transparência.",
    ]
  },
  {
    "version": "0.4.1",
    "date": "2026-08-02",
    "highlights": [
      "Atualiza os links do GitHub Releases e do atualizador automático para apontarem ao repositório canônico do QianNing Agent.",
      "Atualiza a documentação do projeto, dos plugins e das versões para usar o nome do repositório QianNing Agent.",
    ]
  },
  {
    "version": "0.4.0",
    "date": "2026-08-01",
    "highlights": [
      "Os plugins agora podem fornecer skills, temas, servidores MCP, serviços residentes e um barramento de mensagens entre plugins.",
      "O SDK de plugins declara todos os novos tipos de capacidade para que os autores possam ativá-los no manifesto.",
      "O núcleo do host valida as contribuições de recursos e determina automaticamente as permissões de cada plugin.",
      "O prompt de sistema do agente agora inclui skills declaradas por plugins, permitindo que as conversas reconheçam as ferramentas disponíveis.",
      "Página Plugins reprojetada com seletor de modelos, recarga a quente ao salvar e ferramentas de autoria.",
      "Criar um plugin a partir de um template agora abre como projeto a pasta gerada pelo scaffolding.",
      "Menu do cabeçalho do painel de trabalho unificado, com controles mais simples e ações contextuais.",
      "Estilos divididos em arquivos parciais por superfície; CSS duplicado e não utilizado removido.",
    ]
  },
  {
    "version": "0.3.0",
    "date": "2026-07-31",
    "highlights": [
      "O arquivo de projetos de Settings agora exibe seções agrupadas (Pinned / All / Archived), com contagem por seção, pesquisa em tempo real e controles de ordenação.",
      "A largura do painel de trabalho encaixado é menor, melhorando as proporções do layout.",
      "Corrige o estilo do trilho do botão de alternância no tema claro.",
    ]
  },
  {
    "version": "0.2.11",
    "date": "2026-07-31",
    "highlights": [
      "A Pesquisa global agora encontra chats, páginas, configurações e comandos integrados ou de plugins em um só lugar.",
      "Os controles de aparência agora usam cartões de pré-visualização de tema e idioma, e o idioma automático acompanha corretamente a localidade do sistema operacional.",
      "Settings agora tem seções dedicadas de IA e atalhos para facilitar a navegação.",
      "O agente agora carrega instruções de projeto AGENTS.md/CLAUDE.md em camadas, com editores para AGENTS.md global e do projeto.",
      "O arquivo de projetos agora pesquisa títulos de sessões e mostra atividades da mais recente para a mais antiga, contagem de sessões, horários e histórico expansível.",
      "Corrige uma falha na inicialização do desktop causada por uma regressão no preload em sandbox.",
      "Reduz em cerca de 55% o tamanho auditado do aplicativo macOS descompactado, mantendo o realce de sintaxe offline e o suporte ao terminal nativo.",
    ]
  },
  {
    "version": "0.2.10",
    "date": "2026-07-30",
    "highlights": [
      "Adiciona uma barra superior de conversa no estilo Codex/WorkBuddy, com controles aprimorados.",
      "Aprimora a transcrição do chat e o estilo da prosa Markdown para facilitar a leitura.",
      "Unifica o cabeçalho do painel de trabalho com o menu de contexto e anima o recolhimento da barra lateral.",
      "Combina os lançadores de ferramentas em um menu suspenso de criação para simplificar a interface.",
      "Encaixa o painel de trabalho na janela fixa, em vez de expandi-la.",
      "Aprimora os controles da barra superior: alternância para remover duplicatas, proteção dos controles e alinhamento no macOS.",
    ]
  },
  {
    "version": "0.2.8",
    "date": "2026-07-29",
    "highlights": [
      "Os avisos de atualização e Settings agora abrem notas de versão completas e localizadas.",
      "As animações de expansão e recolhimento do painel de trabalho estão mais suaves.",
      "Conversas longas compactam lotes grandes de resultados de ferramentas com mais confiabilidade.",
    ]
  },
  {
    "version": "0.2.7",
    "date": "2026-07-28",
    "highlights": [
      "Respostas Markdown podem exibir imagens, áudio e vídeo em linha.",
      "Imagens remotas são exibidas com a política de segurança de conteúdo atualizada.",
      "A marcação de mídia é sanitizada, permitindo somente tags seguras.",
    ]
  },
  {
    "version": "0.2.6",
    "date": "2026-07-28",
    "highlights": [
      "Pontos de controle de contexto no limite de cada turno compactam conversas longas sem ocultar o histórico.",
      "Torna a troca de conversas mais fluida com transcrições em cache e um quadro estável.",
      "As ferramentas encaixadas mantêm largura fixa para que o chat continue legível ao lado do painel de trabalho.",
      "O menu Project pode abrir a pasta no gerenciador de arquivos do sistema.",
      "As linhas de prompt do Composer deixam de exibir um ícone de marca no início.",
    ]
  },
  {
    "version": "0.2.5",
    "date": "2026-07-28",
    "highlights": [
      "Navegação do painel de trabalho reprojetada com um trilho de ferramentas mais claro.",
      "O redimensionamento da janela considera o painel para manter o layout previsível.",
      "As renderizações em streaming são isoladas para interações mais rápidas.",
      "Novas sessões de raciocínio usam por padrão o nível máximo disponível.",
      "Após o envio, a transcrição continua posicionada na mensagem mais recente.",
    ]
  },
  {
    "version": "0.2.4",
    "date": "2026-07-28",
    "highlights": [
      "Os chips do Composer mantêm totalmente visíveis os caracteres descendentes.",
      "Atualiza o pi-ai para modelos Claude mais recentes, incluindo suporte ao Opus 5.",
    ]
  },
  {
    "version": "0.2.3",
    "date": "2026-07-28",
    "highlights": [
      "Textos do Shell reescritos em linguagem simples para usuários em todos os idiomas.",
      "Aprimoramentos na seleção, nos rótulos CJK e na animação ao passar o cursor.",
      "Acabamentos nas superfícies claras do painel de trabalho e de Settings.",
      "Instalações de pré-lançamento agora encontram versões estáveis mais recentes no GitHub Releases.",
    ]
  },
  {
    "version": "0.2.2",
    "date": "2026-07-27",
    "highlights": [
      "Marketplace de plugins com catálogo remoto oficial e painéis de detalhes.",
      "Painéis de plugins isolados e APIs de alto risco sujeitas a controle de acesso.",
      "Permite criar projetos ou sessões clicando com o botão direito nas barras de ferramentas das seções.",
      "Aprimoramentos na tela inicial, na fluidez das animações e na localização (i18n).",
      "A navegação superior do painel de trabalho permite clicar com o botão direito para abrir ferramentas.",
    ]
  },
  {
    "version": "0.2.1",
    "date": "2026-07-27",
    "highlights": [
      "As ferramentas do painel de trabalho são mantidas por conversa.",
      "A entrada de Review fica vinculada à sessão em que as edições foram feitas.",
    ]
  },
  {
    "version": "0.2.0",
    "date": "2026-07-27",
    "highlights": [
      "A barra lateral separa projetos e sessões, com status de tarefa mais claro.",
      "Permite ramificar ou editar respostas do assistente; barras de ferramentas de mensagens usam apenas ícones.",
      "Adiciona acesso à revisão do espaço de trabalho após edições bem-sucedidas em arquivos.",
      "Mapeamentos de atalhos de teclado e modo de desenvolvedor para DevTools.",
      "O catálogo de modelos pi é a referência oficial para modelos de provedores.",
      "O controle de raciocínio fica ao lado do modo no Composer.",
    ]
  },
  {
    "version": "0.1.1",
    "date": "2026-07-26",
    "highlights": [
      "Primeiro lançamento público: cliente desktop de agente de programação com IA, com foco no uso local.",
      "Modos Chat e Agent com respostas em streaming, níveis de raciocínio e gerenciamento de modelos.",
      "Ferramentas de espaço de trabalho com controle de permissões, terminal, navegador e revisão do Git.",
      "Núcleo do host em Rust para armazenamento, segredos, sessões e notificações.",
      "Base para plugins e interface bilíngue em inglês / 简体中文.",
      "Verifica atualizações no GitHub Releases (no aplicativo quando houver suporte).",
    ]
  }
];
