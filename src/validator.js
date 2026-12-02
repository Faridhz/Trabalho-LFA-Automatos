/*
 * AFD do Tema 12 - Horários.
 *
 * A palavra é consumida símbolo por símbolo. Quando não existe transição
 * para um símbolo, o autômato vai para q_erro.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.horariosAFD = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  const alfabeto = new Set("0123456789:apm");
  const estadoInicial = "q0";
  const estadoPoco = "q_erro";

  const estados = new Set([
    "q0", "q_hora_0", "q_hora_1", "q_hora_2", "q_hora_3_9",
    "q_00_09", "q_20_23", "q_10_12", "q_13_19",
    "q_min24_dezena", "q_min24_unidade",
    "q_min_misto_dezena", "q_min_misto_unidade", "q_min_misto_completo",
    "q_min12_dezena", "q_min12_unidade", "q_min12_completo", "q_sufixo",
    "q_aceita_24h", "q_aceita_12h", "q_erro"
  ]);

  const formatosFinais = {
    q_aceita_24h: "24h",
    q_min_misto_completo: "24h",
    q_aceita_12h: "12h"
  };
  const estadosFinais = new Set(Object.keys(formatosFinais));

  // Tabela de transições do AFD: (estado, símbolo) -> próximo estado.
  const transicoes = {};
  const adicionar = (estado, simbolos, destino) => {
    for (const simbolo of simbolos) {
      transicoes[`${estado}|${simbolo}`] = destino;
    }
  };

  adicionar("q0", "0", "q_hora_0");
  adicionar("q0", "1", "q_hora_1");
  adicionar("q0", "2", "q_hora_2");
  adicionar("q0", "3456789", "q_hora_3_9");

  adicionar("q_hora_0", "0123456789", "q_00_09");
  adicionar("q_hora_2", "0123", "q_20_23");
  adicionar("q_hora_2", ":", "q_min12_dezena");
  adicionar("q_hora_1", ":", "q_min12_dezena");
  adicionar("q_hora_1", "012", "q_10_12");
  adicionar("q_hora_1", "3456789", "q_13_19");
  adicionar("q_hora_3_9", ":", "q_min12_dezena");

  adicionar("q_00_09", ":", "q_min24_dezena");
  adicionar("q_20_23", ":", "q_min24_dezena");
  adicionar("q_13_19", ":", "q_min24_dezena");
  adicionar("q_10_12", ":", "q_min_misto_dezena");

  adicionar("q_min24_dezena", "012345", "q_min24_unidade");
  adicionar("q_min24_unidade", "0123456789", "q_aceita_24h");

  adicionar("q_min_misto_dezena", "012345", "q_min_misto_unidade");
  adicionar("q_min_misto_unidade", "0123456789", "q_min_misto_completo");
  adicionar("q_min_misto_completo", "ap", "q_sufixo");

  adicionar("q_min12_dezena", "012345", "q_min12_unidade");
  adicionar("q_min12_unidade", "0123456789", "q_min12_completo");
  adicionar("q_min12_completo", "ap", "q_sufixo");

  adicionar("q_sufixo", "m", "q_aceita_12h");
  adicionar(estadoPoco, alfabeto, estadoPoco);

  function reconhecerHorario(palavra) {
    let estado = estadoInicial;
    const caminho = [estado];

    for (const simbolo of palavra) {
      if (!alfabeto.has(simbolo)) {
        estado = estadoPoco;
      } else {
        estado = transicoes[`${estado}|${simbolo}`] || estadoPoco;
      }
      caminho.push(estado);
    }

    const resultado = estadosFinais.has(estado) ? "aceita" : "rejeita";
    const formato = formatosFinais[estado] ?? null;

    return { palavra, resultado, formato, estadoFinal: estado, caminho };
  }

  return { alfabeto, estados, estadoInicial, estadoPoco, estadosFinais, transicoes, reconhecerHorario };
});
