
// ============================================================
//   ATIVIDADE 01.1 – Variáveis e Tipos Primitivos em JavaScript
// ============================================================
// Instruções: resolva cada exercício no espaço indicado.
// Use console.log() para exibir os resultados.
// ============================================================

// ------------------------------------------------------------
// EXERCÍCIO 1 – Apresentação criativa
// ------------------------------------------------------------
// Crie variáveis para nome, idade e hobby favorito.
// Monte uma frase usando template literal que se apresente e diga o que gosta de fazer.

// → Seu código aqui:


let nome = "junior"
let idade = 26
const hobby= "treinar, jogar video game e estudar"
console.log(`Ola! Meu nome e ${nome}, tenho ${idade} anos, e meu hobby é ${hobby}.`)


// ------------------------------------------------------------
// EXERCÍCIO 2 – Frase sobre clima
// ------------------------------------------------------------
// Crie variáveis para cidade e temperatura atual (número).
// Use template literal para criar uma frase como:
// "Hoje em <cidade> está fazendo <temperatura>°C, perfeito para ..."

// → Seu código aqui:


let cidade = "jaragua do sul"
let temperatura = 23
console.log(`Hoje em ${cidade} esta fazendo ${temperatura}°C, perfeito para tomar um sorvete.`)


// ------------------------------------------------------------
// EXERCÍCIO 3 – Tipos primitivos em frases
// ------------------------------------------------------------
// Crie uma variável de cada tipo primitivo: string, number, boolean, undefined, null.
// Para cada uma, exiba uma frase usando template literal que diga o valor e o tipo.

// → Seu código aqui:


let texto = "ola"
let numero = 12
let tenhoAula = true
let aluno 
let variavel = null

console.log(texto)
console.log(numero)
console.log(tenhoAula)
console.log(aluno)
console.log(variavel)
console.log(typeof texto)
console.log(typeof numero)
console.log(typeof tenhoAula)
console.log(typeof aluno)
console.log(typeof variavel)



// ------------------------------------------------------------
// EXERCÍCIO 4 – Mini história
// ------------------------------------------------------------
// Crie variáveis para personagem, idade, cidade e missão.
// Monte uma frase usando template literal contando uma mini história com esses dados.

// → Seu código aqui:


let personagem = "batman" 
let idadePersonagem = 32
let cidadePersonagem = "Gotham"
let missao = "Salvar gotham das maos dos viloes"
console.log(`Em uma cidade muito longe chamada ${cidadePersonagem},\nmorava um heroi muito subestimado chamado ${personagem}, ele tem ${idadePersonagem} anos, e vive sua vida normal durante o dia, mas a noite assume o papel de salvador da cidade para livrar ${cidadePersonagem}, das maos dos viloes.`)




// ------------------------------------------------------------
// EXERCÍCIO 5 – Mensagem motivacional
// ------------------------------------------------------------
// Crie uma variável com seu nome e outra com um objetivo para este ano.
// Use template literal para criar uma mensagem motivacional personalizada.

// → Seu código aqui:


let meuNome = "junior"
let meuObjetivo = "meu objetivo é focar nos estudos e no trabalho, para evoluir profissionalmente"
console.log(`Ola! Meu nome é ${meuNome}, e ${meuObjetivo}.`)


// ------------------------------------------------------------
// EXERCÍCIO 6 – Menu
// ------------------------------------------------------------
// Utilizando apenas console.log(), reproduza o menu que esta na imagem "exemplo-menu-atividade-01-2" anexa junto a esta atividade

// → Seu código aqui:

console.log("====================================\n         SISTEMA DE USUARIO\n==================================== \n 1 - Ver Perfil\n 2 - Editar Perfil \n 3 - Configuracoes \n 4 - Notificacoes \n 5 - Relatorios \n 6 - Ajuda \n 7 - Sobre o sistema \n 0 - Sair \n====================================\n Digite o numero da opcao desejada\n====================================")