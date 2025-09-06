let bolsa = [];
let nivel = 1;
let moedas = 10;
let historico = [];

// Inicializa a bolsa
function iniciarBolsa() {
  bolsa = [];
  bolsa.push(...Array(5).fill("vermelha"));
  bolsa.push(...Array(3).fill("azul"));
  bolsa.push(...Array(2).fill("verde"));
  historico = [];
  atualizarBolsa();
  atualizarHistorico();
  document.getElementById("resultado").innerText = "";
  atualizarInterface();
  document.getElementById("feedback").innerHTML = "";
}

// Tutorial
function mostrarTutorial() {
  document.getElementById("tutorialModal").style.display = "block";
}

function fecharTutorial() {
  document.getElementById("tutorialModal").style.display = "none";
}

// Jogada com animação
function jogar(escolha) {
  let aposta = parseInt(document.getElementById("valorAposta").value);
  if (aposta <= 0 || aposta > moedas) {
    document.getElementById("resultado").innerText = "⚠️ Aposta inválida!";
    return;
  }
  if (nivel === 2 && bolsa.length === 0) {
    document.getElementById("resultado").innerText =
      "A bolsa está vazia! Resetar o jogo.";
    return;
  }

  document.getElementById("resultado").innerText = "🎲 Sorteando...";

  // Bloqueia os botões durante a animação
  toggleButtons(false);

  let animacoes = 10;
  let cont = 0;
  let interval = setInterval(() => {
    let corAleatoria = bolsa[Math.floor(Math.random() * bolsa.length)];
    atualizarFeedback(corAleatoria);
    cont++;
    if (cont >= animacoes) {
      clearInterval(interval);
      sortearBola(escolha, aposta);
      toggleButtons(true);
    }
  }, 100);
}

// Habilita/desabilita botões
function toggleButtons(ativa) {
  document
    .querySelectorAll(".buttons button")
    .forEach((btn) => (btn.disabled = !ativa));
}

// Feedback visual
function atualizarFeedback(cor) {
  const feedback = document.getElementById("feedback");
  feedback.innerHTML = "";
  let span = document.createElement("span");
  span.innerText = "●";
  span.style.color =
    cor === "vermelha" ? "red" : cor === "azul" ? "blue" : "green";
  feedback.appendChild(span);
}

// Sorteio final
function sortearBola(escolha, aposta) {
  let bolaSorteada;
  if (nivel === 2) {
    let index = Math.floor(Math.random() * bolsa.length);
    bolaSorteada = bolsa[index];
    bolsa.splice(index, 1); // sem reposição
  } else {
    let index = Math.floor(Math.random() * bolsa.length);
    bolaSorteada = bolsa[index]; // com reposição
  }

  historico.push(bolaSorteada);
  atualizarHistorico();

  const feedback = document.getElementById("feedback");
  feedback.innerHTML = "";
  let span = document.createElement("span");
  if (bolaSorteada === escolha) {
    moedas += aposta;
    span.innerText = `+${aposta} 💰`;
  } else {
    moedas -= aposta;
    span.innerText = `-${aposta} ❌`;
  }
  feedback.appendChild(span);

  atualizarBolsa();
  atualizarInterface();
  verificarFimDeNivel();
}

// Atualiza a exibição da bolsa
function atualizarBolsa() {
  let container = document.getElementById("estadoBolsa");
  container.innerHTML = "";
  bolsa.forEach((cor) => {
    let div = document.createElement("div");
    div.classList.add("bola", cor);
    container.appendChild(div);
  });
}

// Atualiza o histórico
function atualizarHistorico() {
  let container = document.getElementById("historico");
  container.innerHTML = "";
  historico.forEach((cor) => {
    let div = document.createElement("div");
    div.classList.add("bola", cor);
    container.appendChild(div);
  });
}

// Interface
function atualizarInterface() {
  document.getElementById("moedas").innerText = `Moedas: ${moedas}`;
  const nivelEl = document.getElementById("nivel");
  nivelEl.innerText = `Nível: ${nivel} (${
    nivel === 1 ? "Com reposição" : "Sem reposição"
  })`;

  // Adiciona a animação
  nivelEl.classList.add("transicao-nivel");

  // Remove a classe após a animação terminar (1 segundo)
  setTimeout(() => {
    nivelEl.classList.remove("transicao-nivel");
  }, 1000);
}

// Verifica condições de vitória/derrota
function verificarFimDeNivel() {
  const resultadoEl = document.getElementById("resultado");

  if (moedas <= 0) {
    resultadoEl.innerHTML =
      "<span class='mensagem-animada gameover'>💀 Game Over! Você ficou sem moedas.</span>";
    return;
  }

  if (nivel === 1 && moedas >= 15) {
    resultadoEl.innerHTML =
      "<span class='mensagem-animada'>🎉 Parabéns! Passou para o Nível 2!</span>";
    nivel = 2;
    iniciarBolsa();
    return;
  }

  if (nivel === 1 && bolsa.length === 0 && moedas < 15) {
    resultadoEl.innerHTML =
      "<span class='mensagem-animada gameover'>💀 Game Over! Não conseguiu moedas suficientes.</span>";
    return;
  }

  if (nivel === 2 && moedas >= 25) {
    resultadoEl.innerHTML =
      "<span class='mensagem-animada vitoria'>🏆 Vitória final! Você é mestre da probabilidade!</span>";
    return;
  }

  if (nivel === 2 && bolsa.length === 0 && moedas < 25) {
    resultadoEl.innerHTML =
      "<span class='mensagem-animada gameover'>💀 Game Over! Não conseguiu moedas suficientes.</span>";
    return;
  }
}

// Resetar jogo
function resetar() {
  nivel = 1;
  moedas = 10;
  iniciarBolsa();
}

// Inicia o jogo automaticamente
iniciarBolsa();
