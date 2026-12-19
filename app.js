"use strict";

const afd = window.horariosAFD;
const byId = (id) => document.getElementById(id);
const form = byId("formulario-horario");
const input = byId("horario");
const tape = byId("fita");
const list = byId("lista-transicoes");
const details = byId("detalhes");
const prev = byId("anterior");
const next = byId("proximo");
const end = byId("ver-final");
let analysis = null;
let symbols = [];
let tokenEls = [];
let step = 0;

const visible = (symbol) =>
  symbol === " " ? "␠" : symbol === "\t" ? "⇥" : symbol;
const setText = (id, text) => {
  byId(id).textContent = text;
};

function renderStep() {
  const path = analysis?.caminho ?? [afd.estadoInicial];
  const from = path[Math.max(0, step - 1)];
  const to = path[step];
  const label = step ? visible(symbols[step - 1]) : "";
  const isError = to === afd.estadoPoco;
  setText("passo", `PASSO ${step} / ${symbols.length}`);
  setText("origem", from);
  setText("simbolo", step ? `— ${label} →` : "→");
  setText("destino", to);
  setText(
    "descricao-passo",
    step
      ? `Passo ${step}: ${from} lê “${label}” e vai para ${to}.${isError ? " Estado-poço." : ""}`
      : `Passo 0: começa em ${from}, antes de ler o primeiro caractere.`,
  );

  tokenEls.forEach((token, i) => {
    token.classList.toggle("done", i < step - 1);
    token.classList.toggle("current", i === step - 1);
    token.classList.toggle("error", i === step - 1 && isError);
  });
  Array.from(list.children).forEach((row, i) =>
    row.classList.toggle("active", i === step - 1),
  );
  prev.disabled = step === 0;
  next.disabled = end.disabled = step === symbols.length;
}

function renderAnalysis(word) {
  analysis = afd.reconhecerHorario(word);
  symbols = Array.from(word);
  step = 0;
  const accepted = analysis.resultado === "aceita";
  const errorAt = analysis.caminho.indexOf(afd.estadoPoco);
  const verdict = byId("veredito");
  verdict.className = `verdict ${accepted ? "accept" : "reject"}`;
  setText("resultado", accepted ? "Horário aceito" : "Horário rejeitado");
  setText(
    "formato",
    analysis.formato ? `Formato ${analysis.formato}` : "Sem formato",
  );
  let note = `Estado final: ${analysis.estadoFinal}.`;
  if (!accepted) {
    if (!word)
      note =
        "Entrada vazia: a leitura termina em q0, que não é um estado final.";
    else if (errorAt > 0)
      note = `Primeiro erro no caractere ${errorAt} (“${visible(symbols[errorAt - 1])}”). Estado final: ${analysis.estadoFinal}.`;
    else
      note = `A entrada terminou em ${analysis.estadoFinal}, antes de chegar a um estado final.`;
  }
  setText("diagnostico", note);
  tape.replaceChildren();
  list.replaceChildren();
  details.hidden = symbols.length === 0;
  tokenEls = symbols.map((symbol, i) => {
    const token = document.createElement("span");
    token.className = "token";
    token.textContent = visible(symbol);
    tape.append(token);
    const row = document.createElement("li");
    row.textContent = `${analysis.caminho[i]} — ${visible(symbol)} → ${analysis.caminho[i + 1]}`;
    list.append(row);
    return token;
  });
  if (!symbols.length) {
    const empty = document.createElement("span");
    empty.className = "tape-empty";
    empty.textContent = "Nenhum caractere.";
    tape.append(empty);
  }
  renderStep();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  renderAnalysis(input.value);
});
document.querySelectorAll("[data-exemplo]").forEach((button) => {
  button.addEventListener("click", () => {
    input.value = button.dataset.exemplo;
    renderAnalysis(input.value);
  });
});
prev.addEventListener("click", () => {
  if (step > 0) step--;
  renderStep();
});
next.addEventListener("click", () => {
  if (step < symbols.length) step++;
  renderStep();
});
end.addEventListener("click", () => {
  step = symbols.length;
  renderStep();
});

setText(
  "metricas",
  `${afd.estados.size} estados · ${afd.estadosFinais.size} estados finais`,
);
input.value = "7:30pm";
renderAnalysis(input.value);
