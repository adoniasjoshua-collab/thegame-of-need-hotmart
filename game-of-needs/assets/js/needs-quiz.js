// Quiz dinamico com 5 perguntas por necessidade (ASCII), mantendo a logica existente

document.addEventListener('DOMContentLoaded', () => {
    const area = new URLSearchParams(window.location.search).get('area');

    // Identifica área selecionada via parâmetros
    const urlParams = new URLSearchParams(window.location.search);
    const selectedArea = urlParams.get('area');

    // Preenche o rótulo da área
    const areaLabelEl = document.getElementById("quiz-area-label");
    if (areaLabelEl && selectedArea) {
        areaLabelEl.textContent = "Área sendo avaliada: " + selectedArea;
    }
    if (!area) {
        document.body.innerHTML = '<p>Area nao especificada. Por favor, retorne e selecione uma area para avaliar.</p>';
        return;
    }

    const questionTextEl = document.getElementById('question-text');
    const optionsContainerEl = document.getElementById('options-container');
    const progressEl = document.getElementById('progress');
    const nextBtn = document.getElementById('next-btn');

    const areaPools = {
        purpose: {
            certainty: [
                { text: "Voce se sente seguro com o rumo desta area da sua vida?", scores: [2, 4, 6, 8, 10] },
                { text: "Quando algo sai do plano aqui, voce consegue se reorganizar sem travar?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce consegue pagar o basico desta area sem medo de faltar?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce consegue descansar sem ficar ruminando problemas aqui?", scores: [2, 4, 6, 8, 10] },
                { text: "Ha rotina ou plano simples que te da previsao neste campo?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce tem clareza de proximo passo caso venha um imprevisto?", scores: [2, 4, 6, 8, 10] },
            ],
            variety: [
                { text: "Esta area ainda traz novidade e desafio ou ficou no automatico?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce inclui momentos de inspiracao, arte ou lazer ligados ao seu proposito?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce testa ideias novas que aproximam voce do que acredita?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce sente liberdade para ajustar o plano quando algo muda?", scores: [2, 4, 6, 8, 10] },
                { text: "Ha curiosidade viva sobre quem voce quer se tornar?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce se permite pequenas aventuras alinhadas ao seu objetivo?", scores: [2, 4, 6, 8, 10] },
            ],
            significance: [
                { text: "O que voce faz aqui representa quem voce e de verdade?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce se orgulha do caminho que esta trilhando, mesmo sem aplauso?", scores: [2, 4, 6, 8, 10] },
                { text: "Sua voz e respeitada quando fala sobre seus valores?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce sente que sua historia tem direcao clara e com sentido?", scores: [2, 4, 6, 8, 10] },
                { text: "Seu papel aqui parece unico e valioso?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce percebe impacto real de viver segundo seu proposito?", scores: [2, 4, 6, 8, 10] },
            ],
            connection: [
                { text: "Voce tem gente confiavel que apoia seus planos pessoais?", scores: [2, 4, 6, 8, 10] },
                { text: "Consegue falar de sonhos e medos sem julgamento?", scores: [2, 4, 6, 8, 10] },
                { text: "Ha pertenca e autenticidade na comunidade ou mentoria que voce segue?", scores: [2, 4, 6, 8, 10] },
                { text: "Alguem nota quando voce desanima e puxa voce de volta?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce consegue reconciliar-se com quem caminha junto quando ha conflito?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce se sente livre para ser voce mesmo com as pessoas mais proximas?", scores: [2, 4, 6, 8, 10] },
            ],
            growth: [
                { text: "Voce percebe evolucao real na sua identidade nos ultimos meses?", scores: [2, 4, 6, 8, 10] },
                { text: "Recebe desafios que te fazem crescer como pessoa?", scores: [2, 4, 6, 8, 10] },
                { text: "Aprende algo util para sua missao toda semana?", scores: [2, 4, 6, 8, 10] },
                { text: "Consegue corrigir rota sem perder a motivacao?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce se sente mais maduro e coerente com seus valores?", scores: [2, 4, 6, 8, 10] },
                { text: "Feedbacks viram acoes praticas na sua rotina pessoal?", scores: [2, 4, 6, 8, 10] },
            ],
            contribution: [
                { text: "Sua vida inspira alguem a se conhecer melhor?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce doa tempo para ajudar pessoas a acharem proposito?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce usa talentos pessoais para servir causas que acredita?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce levanta outras pessoas quando estao perdidas?", scores: [2, 4, 6, 8, 10] },
                { text: "Sente alegria ao ver o impacto da sua jornada na de outros?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce cria espaco para mentorar ou apoiar quem comeca agora?", scores: [2, 4, 6, 8, 10] },
            ],
        },
        relationships: {
            certainty: [
                { text: "Voce se sente seguro emocionalmente dentro de casa?", scores: [2, 4, 6, 8, 10] },
                { text: "Sua familia te apoia quando aperta financeiro ou saude?", scores: [2, 4, 6, 8, 10] },
                { text: "Promessas e combinados sao cumpridos na maioria das vezes?", scores: [2, 4, 6, 8, 10] },
                { text: "Consegue descansar sem medo de brigas inesperadas?", scores: [2, 4, 6, 8, 10] },
                { text: "Existe previsao minima de rotina e responsabilidades no lar?", scores: [2, 4, 6, 8, 10] },
                { text: "Quando surge crise, voces conseguem se organizar rapido?", scores: [2, 4, 6, 8, 10] },
            ],
            variety: [
                { text: "Vocês criam momentos leves e divertidos com frequencia?", scores: [2, 4, 6, 8, 10] },
                { text: "Fazem programas simples fora da rotina (caminhar, ver filme, comer diferente)?", scores: [2, 4, 6, 8, 10] },
                { text: "Riem juntos e contam historias novas?", scores: [2, 4, 6, 8, 10] },
                { text: "Celebram pequenas conquistas como casal ou familia?", scores: [2, 4, 6, 8, 10] },
                { text: "Mudam o roteiro quando o clima fica pesado?", scores: [2, 4, 6, 8, 10] },
                { text: "Experimentam hobbies ou passeios diferentes de vez em quando?", scores: [2, 4, 6, 8, 10] },
            ],
            significance: [
                { text: "Voce se sente valorizado e respeitado na sua familia?", scores: [2, 4, 6, 8, 10] },
                { text: "Sua opiniao pesa nas decisoes do lar?", scores: [2, 4, 6, 8, 10] },
                { text: "Recebe elogios ou reconhecimento pelo que faz em casa?", scores: [2, 4, 6, 8, 10] },
                { text: "Sente que tem um papel claro e importante na familia?", scores: [2, 4, 6, 8, 10] },
                { text: "As pessoas notam seu esforco, mesmo nas tarefas invisiveis?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce se sente respeitado mesmo em desacordos?", scores: [2, 4, 6, 8, 10] },
            ],
            connection: [
                { text: "Vocês conseguem falar de sentimentos sem medo ou julgamento?", scores: [2, 4, 6, 8, 10] },
                { text: "Ha gestos de afeto no dia a dia que importam para voce?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce sente pertencimento real e proximidade verdadeira?", scores: [2, 4, 6, 8, 10] },
                { text: "Quando voce esta mal, alguem percebe e cuida?", scores: [2, 4, 6, 8, 10] },
                { text: "Vocês conseguem se reconciliar depois de discussao?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce sente que pode ser autentico com quem vive com voce?", scores: [2, 4, 6, 8, 10] },
            ],
            growth: [
                { text: "Conflitos em casa terminam em aprendizado e melhoria?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce muda atitudes que machucam quando percebe o impacto?", scores: [2, 4, 6, 8, 10] },
                { text: "Vocês tentam melhorar comunicacao ou rotina com feedback?", scores: [2, 4, 6, 8, 10] },
                { text: "Sente mais maturidade como parceiro, pai/mae ou filho(a)?", scores: [2, 4, 6, 8, 10] },
                { text: "Vocês procuram ajuda (livros, terapia, mentoria) quando precisam?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce enxerga progresso na forma de resolver problemas juntos?", scores: [2, 4, 6, 8, 10] },
            ],
            contribution: [
                { text: "Voce e referencia de paz e equilibrio no lar?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce ajuda nas tarefas ou cuidados de modo constante?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce encoraja sonhos dos que vivem com voce?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce serve a familia com seu talento (cozinhar, arrumar, orientar)?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce se doa mesmo quando esta cansado, de forma equilibrada?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce sente alegria em ver o bem-estar dos seus em parte por sua ajuda?", scores: [2, 4, 6, 8, 10] },
            ],
        },
        work: {
            certainty: [
                { text: "Voce se sente seguro com renda ou trabalho para pagar as contas?", scores: [2, 4, 6, 8, 10] },
                { text: "Tem plano para imprevistos de renda ou clientes?", scores: [2, 4, 6, 8, 10] },
                { text: "Metas e prioridades estao claras para os proximos meses?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce tem recursos ou ferramentas basicas para trabalhar bem?", scores: [2, 4, 6, 8, 10] },
                { text: "Recebe orientacao ou definicoes que dao previsibilidade?", scores: [2, 4, 6, 8, 10] },
                { text: "Consegue dormir sem ansiedade excessiva com trabalho ou dinheiro?", scores: [2, 4, 6, 8, 10] },
            ],
            variety: [
                { text: "Seu trabalho traz desafios saudaveis e nao so repeticao?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce aprende algo novo que te anima na carreira?", scores: [2, 4, 6, 8, 10] },
                { text: "Pode variar tarefas ou projetos para evitar tedio?", scores: [2, 4, 6, 8, 10] },
                { text: "Tem autonomia para testar ideias e melhorar processos?", scores: [2, 4, 6, 8, 10] },
                { text: "Convive com pessoas, clientes ou mercados diferentes que ampliam sua visao?", scores: [2, 4, 6, 8, 10] },
                { text: "Sente energia ao encarar novidades em vez de so apagar incendio?", scores: [2, 4, 6, 8, 10] },
            ],
            significance: [
                { text: "Voce sente que seu papel faz diferenca no trabalho?", scores: [2, 4, 6, 8, 10] },
                { text: "Seu trabalho esta alinhado aos seus valores e etica?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce recebe reconhecimento justo pelo que entrega?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce se orgulha do que produz, mesmo quando ninguem ve?", scores: [2, 4, 6, 8, 10] },
                { text: "Sua opiniao e ouvida em decisoes que afetam seu trabalho?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce sente que cresce em relevancia e impacto na equipe?", scores: [2, 4, 6, 8, 10] },
            ],
            connection: [
                { text: "Voce sente pertencimento na equipe ou empresa?", scores: [2, 4, 6, 8, 10] },
                { text: "Lideres e colegas respeitam voce e sua entrega?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce tem com quem desabafar ou pedir ajuda no trabalho?", scores: [2, 4, 6, 8, 10] },
                { text: "Consegue colaborar sem medo de julgamentos injustos?", scores: [2, 4, 6, 8, 10] },
                { text: "Sente que faz parte de algo maior, e nao isolado?", scores: [2, 4, 6, 8, 10] },
                { text: "Ha clima de confianca para feedback honesto?", scores: [2, 4, 6, 8, 10] },
            ],
            growth: [
                { text: "Voce enxerga um caminho de evolucao profissional aqui?", scores: [2, 4, 6, 8, 10] },
                { text: "Habilidades estao melhorando com pratica ou treinamento?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce recebe feedback e transforma em melhoria?", scores: [2, 4, 6, 8, 10] },
                { text: "Ja assumiu novas responsabilidades que te puxam para cima?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce investe tempo/dinheiro em cursos ou mentorias?", scores: [2, 4, 6, 8, 10] },
                { text: "Esta mais preparado para desafios do que ha um ano?", scores: [2, 4, 6, 8, 10] },
            ],
            contribution: [
                { text: "Voce usa seu trabalho para gerar impacto alem do salario?", scores: [2, 4, 6, 8, 10] },
                { text: "Ajuda colegas a performar melhor quando pode?", scores: [2, 4, 6, 8, 10] },
                { text: "Mentora ou compartilha conhecimento com outros?", scores: [2, 4, 6, 8, 10] },
                { text: "Melhora processos para facilitar a vida da equipe ou clientes?", scores: [2, 4, 6, 8, 10] },
                { text: "Inspira pessoas com sua postura profissional?", scores: [2, 4, 6, 8, 10] },
                { text: "Participa de algo social/voluntario via empresa ou carreira?", scores: [2, 4, 6, 8, 10] },
            ],
        },
        spirituality: {
            certainty: [
                { text: "Voce sente paz e seguranca na fe mesmo em dias dificeis?", scores: [2, 4, 6, 8, 10] },
                { text: "As promessas de Deus ainda acalmam seu coracao quando vem pressao?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce tem rotina simples de orar ou ler algo que te ancora?", scores: [2, 4, 6, 8, 10] },
                { text: "Confia que Deus cuida de voce em crises praticas (contas, saude, familia)?", scores: [2, 4, 6, 8, 10] },
                { text: "Sente direcao espiritual para decidir sem ficar paralisado?", scores: [2, 4, 6, 8, 10] },
                { text: "Tem apoio de comunidade ou amigos de fe para nao desanimar?", scores: [2, 4, 6, 8, 10] },
            ],
            variety: [
                { text: "Sua vida espiritual tem momentos novos, e nao so rotina mecânica?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce usa formas diferentes de buscar a Deus (musica, devocional breve, oracao curta)?", scores: [2, 4, 6, 8, 10] },
                { text: "Participa de experiencias que renovam a fe (servico, grupos, estudos)?", scores: [2, 4, 6, 8, 10] },
                { text: "Encontra alegria e leveza na fe, nao so dever?", scores: [2, 4, 6, 8, 10] },
                { text: "Sente liberdade para ajustar seus habitos espirituais quando trava?", scores: [2, 4, 6, 8, 10] },
                { text: "Ha curiosidade viva para conhecer mais sobre Deus?", scores: [2, 4, 6, 8, 10] },
            ],
            significance: [
                { text: "Voce sente que Deus tem um proposito claro para sua historia?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce ve sentido nas lutas como parte do chamado?", scores: [2, 4, 6, 8, 10] },
                { text: "Sente que sua fe guia escolhas importantes?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce vive valores biblicos mesmo sem aplauso?", scores: [2, 4, 6, 8, 10] },
                { text: "Percebe que sua historia pode abencoar outros?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce se sente relevante no que Deus esta fazendo ao seu redor?", scores: [2, 4, 6, 8, 10] },
            ],
            connection: [
                { text: "Voce sente a presenca e o amor de Deus no dia a dia?", scores: [2, 4, 6, 8, 10] },
                { text: "Consegue falar com Deus com sinceridade sobre tudo?", scores: [2, 4, 6, 8, 10] },
                { text: "Sente-se parte de uma comunidade de fe que acolhe voce?", scores: [2, 4, 6, 8, 10] },
                { text: "Tem com quem orar ou pedir ajuda espiritual quando precisa?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce se sente amado por Deus, nao so obediente?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce celebra conquistas espirituais com outras pessoas?", scores: [2, 4, 6, 8, 10] },
            ],
            growth: [
                { text: "Voce percebe crescimento espiritual no ultimo ano?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce esta deixando habitos que te afastam de Deus?", scores: [2, 4, 6, 8, 10] },
                { text: "Aprende mais da Biblia e aplica de forma pratica?", scores: [2, 4, 6, 8, 10] },
                { text: "Obedece passos pequenos de fe com mais consistencia?", scores: [2, 4, 6, 8, 10] },
                { text: "Disciplina (orar/ler) esta mais estavel do que antes?", scores: [2, 4, 6, 8, 10] },
                { text: "Sua fe produz frutos como paciencia e misericordia?", scores: [2, 4, 6, 8, 10] },
            ],
            contribution: [
                { text: "Voce sente que Deus te usa para abencoar pessoas?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce se disponibiliza para servir mesmo com pouco tempo ou recurso?", scores: [2, 4, 6, 8, 10] },
                { text: "Usa seus dons espirituais ou talentos para edificar outros?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce apoia alguem em necessidade com oracao ou acao pratica?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce pratica generosidade de forma constante?", scores: [2, 4, 6, 8, 10] },
                { text: "Sente alegria em ver pessoas crescendo por sua ajuda?", scores: [2, 4, 6, 8, 10] },
            ],
        },
        default: {
            certainty: [
                { text: "Voce se sente seguro com o rumo desta area da sua vida?", scores: [2, 4, 6, 8, 10] },
                { text: "Quando algo sai do plano aqui, voce consegue se reorganizar sem travar?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce consegue pagar o basico desta area sem medo de faltar?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce consegue descansar sem ficar ruminando problemas desta area?", scores: [2, 4, 6, 8, 10] },
                { text: "As promessas e combinados aqui costumam ser cumpridos por voce e pelos outros?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce sente que tem um plano simples para emergencias nesta area?", scores: [2, 4, 6, 8, 10] },
            ],
            variety: [
                { text: "Esta area traz novidade e desafio ou ficou no piloto automatico?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce inclui momentos simples de diversao nesta area toda semana?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce tem aprendido algo novo aqui que te anima?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce sente liberdade para mudar o roteiro quando precisa?", scores: [2, 4, 6, 8, 10] },
                { text: "Ha curiosidade viva nesta area ou so tedio?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce cria pequenas aventuras baratas ou diferentes para quebrar a rotina?", scores: [2, 4, 6, 8, 10] },
            ],
            significance: [
                { text: "O que voce faz aqui tem valor real para voce?", scores: [2, 4, 6, 8, 10] },
                { text: "Sua voz e respeitada neste campo da vida?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce se orgulha do que entrega aqui, mesmo sem aplauso externo?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce sente que esta area da sua historia tem proposito claro?", scores: [2, 4, 6, 8, 10] },
                { text: "As pessoas percebem e reconhecem sua contribuicao aqui?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce sente que seu papel aqui e unico e faz diferenca?", scores: [2, 4, 6, 8, 10] },
            ],
            connection: [
                { text: "Voce se sente apoiado por gente de confianca nesta area?", scores: [2, 4, 6, 8, 10] },
                { text: "Consegue falar de sentimentos aqui sem medo de julgamento?", scores: [2, 4, 6, 8, 10] },
                { text: "Ha gestos de cuidado e carinho no dia a dia?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce sente pertencimento real, e nao so presenca fisica?", scores: [2, 4, 6, 8, 10] },
                { text: "Quando voce esta mal, alguem nota e se importa?", scores: [2, 4, 6, 8, 10] },
                { text: "Vocês conseguem se reconciliar quando ha conflito?", scores: [2, 4, 6, 8, 10] },
            ],
            growth: [
                { text: "Voce percebe evolucao recente nesta area?", scores: [2, 4, 6, 8, 10] },
                { text: "Recebe desafios que fazem voce crescer?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce investe tempo em aprender algo util aqui?", scores: [2, 4, 6, 8, 10] },
                { text: "Consegue corrigir um erro e melhorar de verdade?", scores: [2, 4, 6, 8, 10] },
                { text: "Sente que esta mais maduro e preparado nesta area?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce recebe feedback e transforma em melhoria pratica?", scores: [2, 4, 6, 8, 10] },
            ],
            contribution: [
                { text: "O que voce faz aqui ajuda alguem de forma pratica?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce separa tempo para servir alem dos seus interesses?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce inspira pessoas ao seu redor com sua atitude aqui?", scores: [2, 4, 6, 8, 10] },
                { text: "Usa seus talentos para melhorar o ambiente desta area?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce sente alegria ao ver o impacto que gera?", scores: [2, 4, 6, 8, 10] },
                { text: "Voce oferece ajuda constante, mesmo que pequena, nesta area?", scores: [2, 4, 6, 8, 10] },
            ],
        },
    };

    const needsQuestions = areaPools[area] || areaPools.default;

    const needsScores = {
        certainty: [], variety: [], significance: [],
        connection: [], growth: [], contribution: []
    };

    let currentQuestionIndex = 0;
    let selectedScore = null;

    function shuffle(arr) {
        return arr.sort(() => Math.random() - 0.5);
    }

    function generateQuiz() {
        const needs = Object.keys(needsQuestions);
        const questionsPerNeed = 3; // total 18

        const selectedByNeed = needs.flatMap((need) => {
            const pool = needsQuestions[need];
            const picked = shuffle([...pool]).slice(0, questionsPerNeed);
            return picked.map((q) => ({ ...q, need }));
        });

        return shuffle(selectedByNeed);
    }

    const quizQuestions = generateQuiz();

    function displayQuestion() {
        if (currentQuestionIndex >= quizQuestions.length) {
            finishQuiz();
            return;
        }

        const question = quizQuestions[currentQuestionIndex];
        questionTextEl.textContent = question.text;
        optionsContainerEl.innerHTML = '';
        selectedScore = null;
        nextBtn.disabled = true;

        const answerOptions = [
            { label: "Nao faco / nunca", score: 0 },
            { label: "Quase nunca", score: 2 },
            { label: "As vezes", score: 4 },
            { label: "Com frequencia", score: 6 },
            { label: "Quase sempre", score: 8 },
            { label: "Sempre / ensino outros", score: 10 },
        ];

        answerOptions.forEach((option) => {
            const button = document.createElement('button');
            button.className = 'option-btn';
            button.textContent = `${option.label} (${option.score})`;
            button.dataset.score = option.score;
            button.addEventListener('click', () => {
                document.querySelectorAll('.option-btn').forEach(btn => btn.classList.remove('selected'));
                button.classList.add('selected');
                selectedScore = parseInt(button.dataset.score, 10);
                nextBtn.disabled = false;
            });
            optionsContainerEl.appendChild(button);
        });

        progressEl.textContent = `Pergunta ${currentQuestionIndex + 1} de ${quizQuestions.length}`;
    }

    function handleNextQuestion() {
        if (selectedScore === null) return;

        const currentQuestion = quizQuestions[currentQuestionIndex];
        needsScores[currentQuestion.need].push(selectedScore);

        // Atualizar barra de progresso
        const progressBar = document.getElementById("quiz-progress-bar");
        const progressPercent = Math.round(((currentQuestionIndex + 1) / quizQuestions.length) * 100);
        if (progressBar) {
            progressBar.style.width = progressPercent + "%";
        }

        currentQuestionIndex++;
        displayQuestion();
    }

    function finishQuiz() {
        const results = {};
        for (const need in needsScores) {
            const scores = needsScores[need];
            if (scores.length > 0) {
                const average = scores.reduce((a, b) => a + b, 0) / scores.length;
                results[need] = average.toFixed(1);
            } else {
                results[need] = 0; // Default se nenhuma pergunta daquela necessidade apareceu
            }
        }

        const queryParams = new URLSearchParams({
            area,
            certainty: results.certainty,
            variety: results.variety,
            significance: results.significance,
            connection: results.connection,
            growth: results.growth,
            contribution: results.contribution
        });

        window.location.href = `needs-results.html?${queryParams.toString()}`;
    }

    nextBtn.addEventListener('click', handleNextQuestion);

    displayQuestion();
});
