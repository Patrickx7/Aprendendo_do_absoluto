//Tudo entre aspas é string. Há três formas de escrever:

const a = "Aspas duplas";
const b = 'aspas simples';
const c = `crase (template string ''' veremos em detalhe adiante)`;

//Strings têm propriedades e métodos úteis:

const frase = "JavaScript é divertido" ;

console.log(frase.length);                            //22 (Quantidade de caracteres)
console.log(frase.toUpperCase());                     //"JAVASCRIPT É DIVERTIDO"
console.log(frase.toLowerCase());                     //"javascript é divertido"
console.log(frase.includes("diver"));                 //true
console.log(frase[0]);                                // "J" (acesso por posição, começa em 0!)

//NUMBER ------ NÚMEROS

//JavaScript usa um único tipo para inteiros e decimais:

const inteiro = 42; 
const decimal = 3.14;         //Atença: PONTO, não vírgula!
const negativo = -7;

//valores numéricos especiais:
console.log(10 / 0);              //infinity
console.log("abc" * 2);           //NaN (Not a Number - conta inválida)

//cuidado clásico com decimais (Acontece em quase todas as linguagens):

console.log(0.1 + 0.2);           //0.30000000000000004  (!)
console.log(0.1 + 0.2 === 0.3);   //false

//solução comum para exibição:
console.log((0.1 + 0.2).toFixed(2)); // "0.30"
// Para dinheiro em sistemas reais, trabalha-se em centavos (inteiros).

// boolean ------- verdadeiro ou falso

//Apenas dois valores: true e false. É o tipo das decisões:

const maiorDeIdade = true;
const temDesconto = false;
console.log(5 > 3);       //true
console.log(5 === 3);     //false

/* UNDEFINED -----"ainda não tem valor"

É o valor automático de uma variável declada sem atribuição */ 

let resposta;
console.log (resposta);   //undefined

/* NULL --- "Ausência intencional de valor"

Diferente de undefined, o null é você dizendo de propósito: "Aqui não há nada". */

let usuarioLogado = null; // ninguém logado AINDA, por decisão nossa;

// Resumindo a diferença: undefined = "esqueceram de preencher"; null = "preenchido com "nada" de propósito".

/* O operador typeof

 Para descobrir o tipo de qualquer valor:*/

 console.log(typeof "olá");                //string
 console.log(typeof 42);                   //number
 console.log(typeof true);                 //boolean
 console.log(typeof undefined);            //undefined
 console.log( typeof null);                // object        <= BUG histórico da linguagem!
 console.log(typeof {});                   // object
 console.log(typeof []);                   //object      (arrays são objetos)

// Sim, type of null retornar "object" é um bug de 1995 mantido até hoje por compatibilidade. Decore essa pegadinha ---------- cai em entrevista.

/* Conversão de tipos
Conversão explícita (você no controle ------ prefira esta)*/

// String => Number
Number("42");                              // 42
Number("3.14");                            // 3.14
Number("abc");                             // NaN
parseInt("42px");                          // 42    (lê números do início e para)
parseFloat("3.14m");                       // 3.14

// Number -> String
String(42);                                // "42"
(42).toString();                           // "42"

// Qualquer coisa -> Boolean
Boolean(1);                                // true 
Boolean(0);                                // false
Boolean("");                               // true
Boolean("oi");                             // false

/* Conversão implícita (coerção ------ a linguagem decide sozinha)

Aqui mora perigo. JavaScript tenta "ajudar" convertendo tipos automaticamente:*/

console.log("5" + 3);                      // "53"           <- + com string vira CONCATENAÇÃO
console.log("5" - 3);                      //                <- - força conversão para número
console.log("5" * "2");                    // 10
console.log(1 + true);                     // 2              (true vira 1)

//A regra que mais derruba iniciante: o + com qualquer string envolvida concatena; os demais operadores aritméticos convertem para número.

/* VALORES TRUTHY E FALSY
Quando JavaScript precisa de um boolean (num if, por exemplo), ele converte qualquer valor. Os quie viram false são apenas seis --- decore - os: 

FALSY: false 0 "" null undefined NaN 

Todo resto é TRUTHY, incluindo "0" (string), [] (array vazio) e {} (objeto vazio). */

if ("") console.log("não imprime");        // "" é falsy
if ("0") console.log("imprime!");          // string não-vazia é truthy
if (0) console.log("não imprime");         // 0 é falsy

/* Erros comuns 
1. Somar número com string vinda de formulário/ prompt:*/

const idade = prompt("Sua idade?"); // prompt SEMPRE retorna string!
console.log(idade + 1); // se digitou 20 -> "201" (concatenou!)
// Correto:
const idadeNumero = Number(prompt("Sua idade?"));
console.log(idadeNumero + 1); // 21

/*
2. Comparar com NaN diretamente:*/

const x = Number ("abc");                   // NaN
console.log(x === NaN);                            // FALSE! NaN não é igual nem a si mesmo
console.log(Number.isNaN);                          // TRUE <- forma correta de verificar

/*
3. Usar vírgula em decimais:*/

//const preco = 10,50; // não é o que você pensa! Use ponto:
const precoCorreto = 10.50;

/*
4. Confiar na coerção do == (veremos a seguir, em operadores).*/







