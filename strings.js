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

