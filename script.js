// Passo 3: pegar os elementos pelo id
const botao = document.getElementById("botao-contato");
const paragrafo = document.getElementById("contato");

// Passo 4: ao clicar, mostra o e-mail
botao.addEventListener("click", function () {

  // mostra o e-mail no parágrafo vazio
  paragrafo.textContent = "E-mail: geovanni@email.com";

  // "Agora é com você": o texto do botão muda depois do clique
  botao.textContent = "Contato exibido";
});
