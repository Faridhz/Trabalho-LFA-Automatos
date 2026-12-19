const { reconhecerHorario } = require("../src/validator.js");

const casos = [
  // Casos obrigatórios.
  ["00:00", "24h"], ["23:59", "24h"], ["7:30pm", "12h"], ["12:00am", "12h"],
  ["24:00", null], ["07:30pm", null], ["13:00pm", null], ["9:5am", null], ["12:60pm", null],
  // Dez válidos adicionais.
  ["01:05", "24h"], ["09:59", "24h"], ["13:00", "24h"], ["20:00", "24h"], ["11:59am", "12h"],
  ["1:00pm", "12h"], ["10:10pm", "12h"], ["12:59pm", "12h"], ["12:00", "24h"], ["2:00am", "12h"],
  // Dez inválidos adicionais.
  ["00:60", null], ["25:00", null], ["1:00", null], ["1:000pm", null], ["0:30pm", null],
  ["7:30PM", null], ["12:00pmm", null], ["abc", null], ["", null], ["7:30xm", null]
];

const percursos = [
  ["7:30pm", ["q0", "q_hora_3_9", "q_min12_dezena", "q_min12_unidade",
    "q_min12_completo", "q_sufixo", "q_aceita_12h"], -1],
  ["24:00", ["q0", "q_hora_2", "q_erro", "q_erro", "q_erro", "q_erro"], 2],
  ["12:60pm", ["q0", "q_hora_1", "q_10_12", "q_min_misto_dezena",
    "q_erro", "q_erro", "q_erro", "q_erro"], 4],
  ["7:30p", ["q0", "q_hora_3_9", "q_min12_dezena", "q_min12_unidade",
    "q_min12_completo", "q_sufixo"], -1],
  ["🕐", ["q0", "q_erro"], 1]
];

function executarTestes() {
  let falhas = 0;
  const rotulo = (formato) => formato ? `aceita (${formato})` : "rejeita";

  for (const [palavra, esperado] of casos) {
    const { resultado, formato, estadoFinal, caminho } = reconhecerHorario(palavra);
    const caminhoValido = caminho[0] === "q0" &&
      caminho.length === [...palavra].length + 1 && caminho.at(-1) === estadoFinal;
    const passou = formato === esperado &&
      resultado === (esperado ? "aceita" : "rejeita") && caminhoValido;
    if (!passou) falhas += 1;
    const status = passou ? "OK" : "FALHA";
    console.log(`${status.padEnd(6)} ${JSON.stringify(palavra).padEnd(12)} esperado: ${rotulo(esperado)} | obtido: ${rotulo(formato)}`);
  }

  for (const [palavra, esperado, primeiroErro] of percursos) {
    const { caminho } = reconhecerHorario(palavra);
    const passou = caminho.length === esperado.length &&
      caminho.every((estado, i) => estado === esperado[i]) &&
      caminho.indexOf("q_erro") === primeiroErro;
    if (!passou) falhas += 1;
    console.log(`${passou ? "OK" : "FALHA"}     percurso de ${JSON.stringify(palavra)}`);
  }

  const total = casos.length + percursos.length;
  console.log(`\n${total - falhas}/${total} testes passaram.`);
  process.exitCode = falhas === 0 ? 0 : 1;
}

if (require.main === module) executarTestes();
module.exports = casos;
