// ===== BOTÃO DE CONTATO =====
const botao = document.getElementById("botao-contato");
const paragrafo = document.getElementById("contato");

botao.addEventListener("click", function () {
  paragrafo.textContent = "E-mail: geovanni@email.com";
  botao.textContent = "Contato exibido";
});

// ===== CALCULADORA DE MÉDIA =====
const nota1 = document.getElementById("nota1");
const nota2 = document.getElementById("nota2");
const btnCalcular = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");

btnCalcular.addEventListener("click", function () {

  // campo vazio? Number("") vira 0, então a gente checa antes
  if (nota1.value === "" || nota2.value === "") {
    resultado.textContent = "Digite as duas notas!";
    resultado.style.color = "red";
    return;
  }

  // lê e converte pra número (a atividade pede Number())
  const n1 = Number(nota1.value);
  const n2 = Number(nota2.value);

  // calcula a média
  const media = (n1 + n2) / 2;

  // "Agora é com você": Aprovado ou Reprovado com if/else
  let situacao;
  if (media >= 6) {
    situacao = "Aprovado";
    resultado.style.color = "green";
  } else {
    situacao = "Reprovado";
    resultado.style.color = "red";
  }

  // mostra na tela: "Sua média é 7.5 — Aprovado"
  resultado.textContent = "Sua média é " + media + " — " + situacao;
});