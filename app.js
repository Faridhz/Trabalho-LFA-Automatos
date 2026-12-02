const { reconhecerHorario } = window.horariosAFD;

const form = document.querySelector("#formulario-horario");
const entrada = document.querySelector("#horario");
const resultado = document.querySelector("#resultado");
const formato = document.querySelector("#formato");
const caminho = document.querySelector("#caminho");
const estadoFinal = document.querySelector("#estado-final");

function exibirAnalise(palavra) {
  const analise = reconhecerHorario(palavra);
  const aceito = analise.resultado === "aceita";

  resultado.textContent = aceito ? "Horário aceito" : "Horário rejeitado";
  resultado.className = `resultado ${aceito ? "resultado--ok" : "resultado--erro"}`;
  formato.textContent = analise.formato ? `Formato ${analise.formato}` : "Formato não identificado";
  caminho.textContent = analise.caminho.join(" → ");
  estadoFinal.textContent = analise.estadoFinal;
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  exibirAnalise(entrada.value);
  entrada.focus();
});

document.querySelectorAll("[data-exemplo]").forEach((botao) => {
  botao.addEventListener("click", () => {
    entrada.value = botao.dataset.exemplo;
    exibirAnalise(entrada.value);
    entrada.focus();
  });
});

exibirAnalise("");
