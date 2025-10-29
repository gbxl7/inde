/*
let nota1 = Number(prompt("Digite a primeira nota:"));

let nota2 = Number(prompt("Digite a segunda nota:"));

let nota3 = Number(prompt("Digite a terceira nota:"));

let media = (nota1 + nota2 + nota3) / 3;

alert(`A média do aluno é:  ${media}`);

if (media >= 7) {
  alert("Aluno Aprovado!");
} else {
  alert("Aluno Reprovado!");
}


| Linha/Bloco                 | O que faz / Explicação                                                                                  |
|---------------------------------------------------------------------------------------------------------------------------------------|
| `let nota1 = Number(prompt("Digite a primeira nota:"));`  | Pede pro usuário a primeira nota e converte o texto digitado para número  |
|-----------------------------------------------------------| e armazena em `nota1`.                                                    |
| `let nota2 = Number(prompt("Digite a segunda nota:"));`   | Pede ao usuário a segunda nota, converte para número e armazena em `nota2`|
| `let nota3 = Number(prompt("Digite a terceira nota:"));`  | Pede ao usuário a terceira nota, converte para número e armazena em`nota3´|
| `let media = (nota1 + nota2 + nota3) / 3;`                | Calcula a média aritmética das três notas somando e dividindo por 3,      |
|-----------------------------------------------------------| guarda em `media`.                                                        |
| `alert(`A média do aluno é: ${media}`);`                  | Mostra uma janela com a mensagem contendo o valor da média calculada.     |
|-----------------------------------------------------------|("Aluno Reprovado!"); }` | Verifica se a média é maior ou igual a 7. Se sim|
|                                                           |  avisa que o aluno está aprovado; senão, reprovado.                       |
| **Observação:**                                           | O comando `prompt` estava escrito errado como `pronpt` na imagem. Deve ser|
|                                                           |   corrigido para funcionar.                                               |
|---------------------------------------------------------------------------------------------------------------------------------------|
*/

//============================================== EXERCICIO NUMERO 2 ===================================================================//

let preco = Number(prompt("Digite o preço do produto (em reais):"));

if (!preco && preco !== 0 || preco < 0) {
  alert("Por favor, digite um valor válido!");
} else {
  let desconto = 0;

  if (preco <= 100) {
    desconto = 0.10;
  } else if (preco <= 200) {
    desconto = 0.20;
  } else if (preco <= 300) {
    desconto = 0.30;
  }

  let valorFinal = preco * (1 - desconto);
  alert(`O valor final do produto é R$ ${valorFinal}`);

  let devolucao = preco - valorFinal;
  alert(`O valor retornado foi de R$ ${devolucao}`);
}


