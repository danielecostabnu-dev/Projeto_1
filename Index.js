import { stdin, stdout } from "process";
import { createInterface } from "node:readline/promises";

// 1. Importando todas as operações da pasta services
import { adicao } from "./services/adicao.js";
import { subtracao } from "./services/subtracao.js";
import { multiplicacao } from "./services/multiplicacao.js";
import { divisao } from "./services/divisao.js";

async function main() {
  const interfaceConsole = createInterface(stdin, stdout);

  try {
    const respostaOperação = await interfaceConsole.question(
      "Digite a operação (+, -, *, /):\n"
    );

    const aString = await interfaceConsole.question("Digite o primeiro número: \n");
    const bString = await interfaceConsole.question("Digite o segundo número: \n");

    // 2. DESAFIO 1: Transformar texto em número e validar
    const a = Number(aString);
    const b = Number(bString);

    if (isNaN(a) || isNaN(b)) {
      throw new Error("Ops! Você precisa digitar números válidos.");
    }

    let resultado;

    // 3. DESAFIO 2: Usar as operações importadas
    switch (respostaOperação) {
      case "+":
        resultado = adicao(a, b);
        break;
      case "-":
        resultado = subtracao(a, b);
        break;
      case "*":
        resultado = multiplicacao(a, b);
        break;
      case "/":
        resultado = divisao(a, b);
        break;
      default:
        throw new Error(`A operação "${respostaOperação}" não é suportada.`);
    }

    console.log(`\n✅ Resposta da operação: ${resultado}`);

  } catch (error) {
    // Exibe o erro de forma amigável
    console.error(`\n❌ Erro: ${error.message}`);
  } finally {
    // 4. BÔNUS: Resolve o problema do console preso
    interfaceConsole.close();
  }
}

main();