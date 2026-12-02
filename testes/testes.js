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

  console.log(`\n${casos.length - falhas}/${casos.length} testes passaram.`);
  process.exitCode = falhas === 0 ? 0 : 1;
}

if (require.main === module) executarTestes();
module.exports = casos;
