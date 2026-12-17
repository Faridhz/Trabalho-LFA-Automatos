# AFD de Horários

Aplicação web do Tema 12 de Linguagens Formais e Autômatos. O programa reconhece horários nos formatos 24h e 12h usando um autômato finito determinístico explícito.

[**Testar a demonstração no navegador**](https://faridhz.github.io/Trabalho-LFA-Automatos/)

## Demonstração em execução

**Entrada aceita: `7:30pm`.** O autômato reconhece o formato de 12 horas e chega ao estado `q_aceita_12h`.

![Demonstração do AFD aceitando 7:30pm, com o caminho das transições](docs/capturas/afd-horario-aceito.jpg)

**Entrada rejeitada: `24:00`.** A hora está fora do intervalo válido e o autômato chega ao estado `q_erro`.

![Demonstração do AFD rejeitando 24:00, com o caminho até o estado de erro](docs/capturas/afd-horario-rejeitado.jpg)

## Identificação

- Aluno: Farid Hassan Zareh

## Como executar

1. Abra `index.html` em um navegador.
2. Digite um horário e clique em **Validar horário**.
3. Para executar os testes automáticos, abra um terminal na pasta do projeto e rode o comando abaixo com o Node.js instalado.

```bash
node testes/testes.js
```

Não há dependências nem instalação de framework.

## Regras

- 24h: `HH:MM`, de `00:00` a `23:59`.
- 12h: `H:MMam`, `H:MMpm`, `HH:MMam` ou `HH:MMpm`, com horas de `1` a `12` sem zero à esquerda.
- Minutos entre `00` e `59`.
- Símbolos inválidos e transições inexistentes vão para `q_erro`.

## Estrutura

- `index.html`: interface.
- `styles.css`: apresentação responsiva.
- `app.js`: conexão entre a interface e o AFD.
- `src/validator.js`: alfabeto, estados, transições e reconhecimento.
- `testes/testes.js`: testes obrigatórios e adicionais.
- [`docs/relatorio.pdf`](docs/relatorio.pdf): definição formal, modelagem e resultados.
- [`docs/diagrama.png`](docs/diagrama.png): diagrama do AFD.
- `docs/diagrama.dot`: fonte do diagrama em formato Graphviz.

## Entendendo o reconhecimento

Depois de ler `12:00`, o AFD chega a `q_min_misto_completo`, que aceita a entrada como 24h se ela terminar ali. Se ler `a` ou `p`, passa a esperar `m` para aceitar o horário como 12h.

O script executa 9 casos obrigatórios e 20 adicionais. Para cada palavra, ele compara a aceitação e o formato esperado e confere o tamanho do caminho.
