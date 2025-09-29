document.addEventListener("DOMContentLoaded", () => {
  // --- DOM Elements ---
  const conversationDisplay = document.getElementById("conversation-display")
  const choicesArea = document.getElementById("choices-area")
  const restartButton = document.getElementById("restart-button")
  const messageBox = document.getElementById("message-box")
  const messageText = document.getElementById("message-text")
  const closeMessageBtn = document.getElementById("close-message-btn")

  // --- Conversation Flow Data ---
  const conversationNodes = {
    start: {
      message: "⚽ Olá! Sou seu assistente especializado em futebol mundial. O que você gostaria de saber hoje?",
      choices: [
        { text: "🏆 Curiosidades do futebol", nextNodeId: "curiosities" },
        { text: "📰 Notícias atuais", nextNodeId: "current_news" },
        { text: "📚 Feitos históricos", nextNodeId: "historical_facts" },
        { text: "⭐ Jogadores famosos", nextNodeId: "famous_players" },
      ],
    },
    curiosities: {
      message: "🤔 Que tipo de curiosidade sobre futebol te interessa mais?",
      choices: [
        { text: "🌍 Curiosidades mundiais", nextNodeId: "world_curiosities" },
        { text: "🏟️ Sobre estádios", nextNodeId: "stadium_facts" },
        { text: "⚽ Regras e arbitragem", nextNodeId: "rules_facts" },
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
      ],
    },
    world_curiosities: {
      message:
        "🌟 Aqui está uma curiosidade incrível: O Brasil é o único país que participou de todas as Copas do Mundo da FIFA desde 1930! Além disso, a bola de futebol tem exatamente 32 gomos: 12 pentágonos e 20 hexágonos.",
      choices: [
        { text: "🤯 Mais curiosidades!", nextNodeId: "more_curiosities" },
        { text: "🏆 Falar sobre Copas", nextNodeId: "world_cups" },
        { text: "⬅️ Voltar às curiosidades", nextNodeId: "curiosities" },
      ],
    },
    more_curiosities: {
      message:
        "⚡ Sabia que o gol mais rápido da história foi marcado em apenas 2,8 segundos? Foi pelo jogador Ricardo Olivera, do Rio Negro-URU, em 1998! E o jogo de futebol mais longo durou 3 horas e 23 minutos!",
      choices: [
        { text: "🎯 Recordes incríveis", nextNodeId: "records" },
        { text: "🌍 Curiosidades de países", nextNodeId: "country_facts" },
        { text: "⬅️ Voltar às curiosidades", nextNodeId: "curiosities" },
      ],
    },
    stadium_facts: {
      message:
        "🏟️ O maior estádio do mundo é o Rungrado 1º de Maio, na Coreia do Norte, com capacidade para 114.000 pessoas! Já o Maracanã, no Brasil, já chegou a receber mais de 200.000 pessoas em uma partida em 1950!",
      choices: [
        { text: "🇧🇷 Estádios brasileiros", nextNodeId: "brazilian_stadiums" },
        { text: "🌍 Estádios pelo mundo", nextNodeId: "world_stadiums" },
        { text: "⬅️ Voltar às curiosidades", nextNodeId: "curiosities" },
      ],
    },
    rules_facts: {
      message:
        "⚖️ Você sabia que o cartão amarelo e vermelho foram criados por um árbitro inglês inspirado no semáforo de trânsito? E que originalmente não existia o pênalti - foi criado apenas em 1891!",
      choices: [
        { text: "📜 História das regras", nextNodeId: "rules_history" },
        { text: "🟨🟥 Sobre cartões", nextNodeId: "cards_info" },
        { text: "⬅️ Voltar às curiosidades", nextNodeId: "curiosities" },
      ],
    },
    current_news: {
      message: "📰 Sobre que tipo de notícia atual do futebol você gostaria de saber?",
      choices: [
        { text: "🏆 Campeonatos em andamento", nextNodeId: "current_tournaments" },
        { text: "💰 Transferências recentes", nextNodeId: "transfers" },
        { text: "🌟 Destaques da temporada", nextNodeId: "season_highlights" },
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
      ],
    },
    current_tournaments: {
      message:
        "⚽ As principais competições em andamento incluem as ligas europeias (Premier League, La Liga, Serie A, Bundesliga), Copa Libertadores, e eliminatórias para a Copa do Mundo de 2026!",
      choices: [
        { text: "🇪🇺 Ligas europeias", nextNodeId: "european_leagues" },
        { text: "🌎 Futebol sul-americano", nextNodeId: "south_american_football" },
        { text: "🏆 Copa do Mundo 2026", nextNodeId: "world_cup_2026" },
        { text: "⬅️ Voltar às notícias", nextNodeId: "current_news" },
      ],
    },
    transfers: {
      message:
        "💸 O mercado de transferências sempre movimenta milhões! Grandes clubes europeus continuam investindo pesado em talentos jovens e jogadores experientes para fortalecer seus elencos.",
      choices: [
        { text: "🌟 Maiores contratações", nextNodeId: "biggest_signings" },
        { text: "🇧🇷 Brasileiros na Europa", nextNodeId: "brazilians_europe" },
        { text: "⬅️ Voltar às notícias", nextNodeId: "current_news" },
      ],
    },
    historical_facts: {
      message: "📚 Que período histórico do futebol te interessa mais?",
      choices: [
        { text: "🏆 Copas do Mundo históricas", nextNodeId: "historic_world_cups" },
        { text: "👑 Lendas do futebol", nextNodeId: "football_legends" },
        { text: "🏟️ Momentos marcantes", nextNodeId: "memorable_moments" },
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
      ],
    },
    historic_world_cups: {
      message:
        "🏆 A primeira Copa do Mundo foi no Uruguai em 1930, com apenas 13 seleções! O Brasil conquistou seu primeiro título em 1958, na Suécia, com um jovem Pelé de apenas 17 anos marcando 6 gols!",
      choices: [
        { text: "🇧🇷 Copas do Brasil", nextNodeId: "brazil_world_cups" },
        { text: "⚽ Copas memoráveis", nextNodeId: "memorable_cups" },
        { text: "📊 Estatísticas históricas", nextNodeId: "cup_statistics" },
        { text: "⬅️ Voltar aos feitos históricos", nextNodeId: "historical_facts" },
      ],
    },
    football_legends: {
      message:
        "👑 As lendas do futebol marcaram época! Pelé (Brasil), Maradona (Argentina), Cruyff (Holanda), Beckenbauer (Alemanha) são alguns dos maiores nomes que revolucionaram o esporte.",
      choices: [
        { text: "🇧🇷 Lendas brasileiras", nextNodeId: "brazilian_legends" },
        { text: "🌍 Lendas mundiais", nextNodeId: "world_legends" },
        { text: "⚽ Feitos incríveis", nextNodeId: "legendary_achievements" },
        { text: "⬅️ Voltar aos feitos históricos", nextNodeId: "historical_facts" },
      ],
    },
    famous_players: {
      message: "⭐ Sobre quais jogadores famosos você gostaria de saber?",
      choices: [
        { text: "🐐 Messi vs Cristiano", nextNodeId: "messi_cristiano" },
        { text: "🇧🇷 Craques brasileiros", nextNodeId: "brazilian_stars" },
        { text: "🌟 Nova geração", nextNodeId: "new_generation" },
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
      ],
    },
    messi_cristiano: {
      message:
        "🐐 Messi e Cristiano Ronaldo dominaram o futebol por mais de uma década! Messi tem 8 Bolas de Ouro e conquistou a Copa do Mundo de 2022. Cristiano tem 5 Bolas de Ouro e é o maior artilheiro da história com mais de 850 gols!",
      choices: [
        { text: "🏆 Conquistas do Messi", nextNodeId: "messi_achievements" },
        { text: "⚽ Recordes do Cristiano", nextNodeId: "cristiano_records" },
        { text: "📊 Comparação estatística", nextNodeId: "messi_vs_cristiano_stats" },
        { text: "⬅️ Voltar aos jogadores famosos", nextNodeId: "famous_players" },
      ],
    },
    brazilian_stars: {
      message:
        "🇧🇷 O Brasil sempre teve craques incríveis! Atualmente, Neymar, Vinícius Jr., Casemiro, Alisson e muitos outros brilham nos maiores clubes do mundo, mantendo viva a tradição do futebol brasileiro!",
      choices: [
        { text: "⚽ Neymar e sua trajetória", nextNodeId: "neymar_career" },
        { text: "🌟 Promessas brasileiras", nextNodeId: "brazilian_prospects" },
        { text: "🏆 Brasileiros campeões", nextNodeId: "brazilian_champions" },
        { text: "⬅️ Voltar aos jogadores famosos", nextNodeId: "famous_players" },
      ],
    },
    // Nós de finalização e retorno
    world_cups: {
      message:
        "🏆 A Copa do Mundo é o maior evento do futebol! Acontece a cada 4 anos e reúne as 32 melhores seleções do mundo. A próxima será em 2026, nos EUA, Canadá e México, com 48 seleções!",
      choices: [
        { text: "🌟 Mais curiosidades", nextNodeId: "more_curiosities" },
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
      ],
    },
    records: {
      message:
        "📈 Recordes incríveis: Pelé é o único jogador com 3 Copas do Mundo! O maior placar de uma Copa foi Hungria 10x1 El Salvador em 1982. E Fontaine marcou 13 gols em uma única Copa (1958)!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar às curiosidades", nextNodeId: "curiosities" },
      ],
    },
    country_facts: {
      message:
        "🌍 Curiosidades por país: A Inglaterra inventou o futebol, mas nunca sediou uma Copa do Mundo até 1966! A Islândia tem mais jogadores profissionais per capita que qualquer outro país!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar às curiosidades", nextNodeId: "curiosities" },
      ],
    },
    brazilian_stadiums: {
      message:
        "🇧🇷 O Brasil tem estádios icônicos! Maracanã (RJ), Morumbi (SP), Arena Corinthians (SP), Mineirão (MG) são templos do futebol brasileiro, cada um com sua história única!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar às curiosidades", nextNodeId: "curiosities" },
      ],
    },
    world_stadiums: {
      message:
        "🌍 Estádios famosos pelo mundo: Camp Nou (Barcelona), Old Trafford (Manchester), San Siro (Milão), Santiago Bernabéu (Madrid) são catedrais do futebol mundial!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar às curiosidades", nextNodeId: "curiosities" },
      ],
    },
    rules_history: {
      message:
        "📜 As regras evoluíram muito! O futebol começou sem limite de jogadores, depois foram 11. O goleiro só podia usar as mãos em qualquer lugar do campo até 1912!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar às curiosidades", nextNodeId: "curiosities" },
      ],
    },
    cards_info: {
      message:
        "🟨🟥 Os cartões foram usados pela primeira vez na Copa de 1970, no México! O primeiro cartão vermelho da história das Copas foi para Carlos Caszely, do Chile, em 1974!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar às curiosidades", nextNodeId: "curiosities" },
      ],
    },
    european_leagues: {
      message:
        "🇪🇺 As ligas europeias são as mais competitivas do mundo! Premier League (Inglaterra), La Liga (Espanha), Serie A (Itália), Bundesliga (Alemanha) e Ligue 1 (França) reúnem os melhores talentos!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar às notícias", nextNodeId: "current_news" },
      ],
    },
    south_american_football: {
      message:
        "🌎 O futebol sul-americano é paixão pura! Copa Libertadores e Sul-Americana movimentam o continente, com clubes brasileiros e argentinos dominando historicamente!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar às notícias", nextNodeId: "current_news" },
      ],
    },
    world_cup_2026: {
      message:
        "🏆 A Copa de 2026 será histórica! Primeira com 48 seleções, em 3 países (EUA, Canadá, México). O Brasil busca o hexa após 24 anos do penta em 2002!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar às notícias", nextNodeId: "current_news" },
      ],
    },
    biggest_signings: {
      message:
        "💰 As maiores contratações da história: Neymar (€222mi), Mbappé (€180mi), Coutinho (€160mi). O mercado não para de crescer com valores astronômicos!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar às notícias", nextNodeId: "current_news" },
      ],
    },
    brazilians_europe: {
      message:
        "🇧🇷 Brasileiros dominam a Europa! Vinícius Jr. (Real Madrid), Casemiro (Manchester United), Alisson (Liverpool), Marquinhos (PSG) são alguns dos destaques!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar às notícias", nextNodeId: "current_news" },
      ],
    },
    brazil_world_cups: {
      message:
        "🇧🇷 O Brasil é o maior campeão mundial com 5 títulos: 1958, 1962, 1970, 1994 e 2002! A seleção de 1970 é considerada a melhor de todos os tempos!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar aos feitos históricos", nextNodeId: "historical_facts" },
      ],
    },
    memorable_cups: {
      message:
        "⚽ Copas memoráveis: México 1970 (Brasil campeão), Argentina 1978 (Maradona jovem), México 1986 (mão de Deus), Brasil 2014 (7x1), Rússia 2018 (França campeã)!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar aos feitos históricos", nextNodeId: "historical_facts" },
      ],
    },
    cup_statistics: {
      message:
        "📊 Estatísticas das Copas: Brasil lidera com 5 títulos, Alemanha e Itália têm 4 cada. Klose é o maior artilheiro com 16 gols. Pelé é o mais jovem a marcar em final (17 anos)!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar aos feitos históricos", nextNodeId: "historical_facts" },
      ],
    },
    brazilian_legends: {
      message:
        "🇧🇷 Lendas brasileiras: Pelé (Rei do Futebol), Garrincha (Alegria do Povo), Ronaldo (Fenômeno), Ronaldinho (Bruxo), Romário, Bebeto, Cafu, Roberto Carlos e muitos outros!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar aos feitos históricos", nextNodeId: "historical_facts" },
      ],
    },
    world_legends: {
      message:
        "🌍 Lendas mundiais: Maradona (Argentina), Cruyff (Holanda), Beckenbauer (Alemanha), Di Stéfano (Argentina/Espanha), Puskas (Hungria), Best (Irlanda do Norte)!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar aos feitos históricos", nextNodeId: "historical_facts" },
      ],
    },
    legendary_achievements: {
      message:
        "⚽ Feitos lendários: Pelé único com 3 Copas, Maradona carregou a Argentina em 1986, Cruyff revolucionou o futebol, Beckenbauer ganhou tudo como jogador e técnico!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar aos feitos históricos", nextNodeId: "historical_facts" },
      ],
    },
    messi_achievements: {
      message:
        "🐐 Conquistas do Messi: 8 Bolas de Ouro, 4 Champions League, 11 La Liga, 1 Copa do Mundo (2022), 1 Copa América (2021). Maior artilheiro da história do Barcelona!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar aos jogadores famosos", nextNodeId: "famous_players" },
      ],
    },
    cristiano_records: {
      message:
        "⚽ Recordes do Cristiano: Maior artilheiro da história (850+ gols), 5 Bolas de Ouro, 5 Champions League, único a marcar em 5 Copas do Mundo, 200+ jogos pela seleção!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar aos jogadores famosos", nextNodeId: "famous_players" },
      ],
    },
    messi_vs_cristiano_stats: {
      message:
        "📊 Messi vs Cristiano: Messi tem mais Bolas de Ouro (8x5), Cristiano mais gols na carreira. Messi tem Copa do Mundo, Cristiano tem Eurocopa. Ambos são lendas únicas!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar aos jogadores famosos", nextNodeId: "famous_players" },
      ],
    },
    neymar_career: {
      message:
        "⚽ Neymar: Revelado no Santos, brilhou no Barcelona ao lado de Messi, quebrou recordes no PSG e é o maior artilheiro da Seleção Brasileira com 79 gols!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar aos jogadores famosos", nextNodeId: "famous_players" },
      ],
    },
    brazilian_prospects: {
      message:
        "🌟 Promessas brasileiras: Endrick (Real Madrid), Estêvão (Palmeiras), Vitor Roque (Barcelona), João Pedro (Brighton) são os futuros craques do futebol brasileiro!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar aos jogadores famosos", nextNodeId: "famous_players" },
      ],
    },
    brazilian_champions: {
      message:
        "🏆 Brasileiros campeões: Alisson e Fabinho (Liverpool), Casemiro (Real Madrid), Thiago Silva (Chelsea), Marquinhos (PSG) conquistaram os maiores títulos da Europa!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar aos jogadores famosos", nextNodeId: "famous_players" },
      ],
    },
    new_generation: {
      message:
        "🌟 Nova geração: Haaland (Noruega), Mbappé (França), Bellingham (Inglaterra), Pedri (Espanha), Gavi (Espanha) são os futuros astros do futebol mundial!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar aos jogadores famosos", nextNodeId: "famous_players" },
      ],
    },
    memorable_moments: {
      message:
        "🏟️ Momentos marcantes: Gol de Pelé na Copa de 1970, mão de Deus do Maradona (1986), final da Champions de 1999 (Manchester United), milagre de Istambul (Liverpool 2005)!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar aos feitos históricos", nextNodeId: "historical_facts" },
      ],
    },
    season_highlights: {
      message:
        "🌟 Destaques da temporada: Grandes contratações, jovens talentos se destacando, recordes sendo quebrados e muita emoção nos principais campeonatos do mundo!",
      choices: [
        { text: "🏠 Voltar ao início", nextNodeId: "start" },
        { text: "⬅️ Voltar às notícias", nextNodeId: "current_news" },
      ],
    },
  }

  let currentNodeId = "start"

  // --- Helper Functions ---
  function showMessage(message) {
    messageText.textContent = message
    messageBox.style.display = "flex"
  }

  function hideMessage() {
    messageBox.style.display = "none"
  }

  function addMessageToDisplay(text, sender) {
    const messageDiv = document.createElement("div")
    messageDiv.classList.add("message", `${sender}-message`)

    const messageContent = document.createElement("div")
    messageContent.classList.add("message-content")

    const messageAvatar = document.createElement("div")
    messageAvatar.classList.add("message-avatar")
    messageAvatar.innerHTML =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" fill="currentColor"/></svg>'

    const messageText = document.createElement("div")
    messageText.classList.add("message-text")
    messageText.textContent = text

    messageContent.appendChild(messageAvatar)
    messageContent.appendChild(messageText)
    messageDiv.appendChild(messageContent)

    conversationDisplay.appendChild(messageDiv)
    conversationDisplay.scrollTop = conversationDisplay.scrollHeight
  }

  function displayNode(nodeId) {
    const node = conversationNodes[nodeId]
    if (!node) {
      addMessageToDisplay("Erro: Informação não encontrada.", "bot")
      choicesArea.innerHTML = ""
      return
    }

    addMessageToDisplay(node.message, "bot")
    choicesArea.innerHTML = ""

    node.choices.forEach((choice) => {
      const button = document.createElement("button")
      button.classList.add("choice-button")
      button.textContent = choice.text
      button.addEventListener("click", () => handleChoice(choice.text, choice.nextNodeId))
      choicesArea.appendChild(button)
    })
  }

  function handleChoice(choiceText, nextNodeId) {
    addMessageToDisplay(choiceText, "user")
    currentNodeId = nextNodeId

    // Pequeno delay para melhor experiência visual
    setTimeout(() => {
      displayNode(currentNodeId)
    }, 500)
  }

  function restartConversation() {
    if (confirm("Tem certeza que deseja reiniciar a conversa?")) {
      conversationDisplay.innerHTML = ""
      addMessageToDisplay("⚽ Bem-vindo ao Futebol Chat! Sou seu assistente especializado em futebol mundial!", "bot")
      currentNodeId = "start"
      displayNode(currentNodeId)
    }
  }

  // --- Event Listeners ---
  restartButton.addEventListener("click", restartConversation)
  closeMessageBtn.addEventListener("click", hideMessage)
  messageBox.addEventListener("click", (e) => {
    if (e.target === messageBox) {
      hideMessage()
    }
  })

  // --- Initialization ---
  displayNode(currentNodeId)
})
