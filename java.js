const numeroSecreto = Math.floor(Math.random() * 100) + 1;
const maxTentativas = 10;
let tentativasRestantes = maxTentativas;

const campoPalpite = document.getElementById("palpite");
const botaoChutar = document.getElementById("chutar");
const mensagem = document.getElementById("mensagem");
const exibicaoTentativas = document.getElementById("tentativas-restantes");

function chutar() {
  const palpite = parseInt(campoPalpite.value, 10);

  if (!Number.isInteger(palpite) || palpite < 1 || palpite > 100) {
    mensagem.textContent = "Digite um número inteiro entre 1 e 100.";
    return;
  }

  tentativasRestantes--;
  exibicaoTentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

  if (palpite === numeroSecreto) {
    mensagem.textContent = "Você acertou!";
    encerrarJogo();
    return;
  }

  if (palpite > numeroSecreto) {
    mensagem.textContent = "O número secreto é menor.";
  } else {
    mensagem.textContent = "O número secreto é maior.";
  }

  if (tentativasRestantes === 0) {
    mensagem.textContent = `Suas tentativas acabaram. O número secreto era ${numeroSecreto}.`;
    encerrarJogo();
  }
}

function encerrarJogo() {
  campoPalpite.disabled = true;
  botaoChutar.disabled = true;
}

botaoChutar.addEventListener("click", chutar);