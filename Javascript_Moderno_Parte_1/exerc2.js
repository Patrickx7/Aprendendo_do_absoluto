// Exercício 1. Sem executar, preveja a saída de cada linha. Depois confirme no console:

console.log(typeof "10");                   //STRING
console.log(typeof 10);                     //NUMBER
console.log("10" + 5);                      // 105
console.log("10" - 5);                      // 5
console.log(typeof (10 > 5));               // BOOLEAN

//Exercício 2. Peça a idade do usuário com prompt, converta corretamente para número e imprima a idade que ele terá daqui a 10 anos.

const idade = Number (prompt("Qual a sua idade?"));

console.log("Daqui 10 anos você terá" + (idade + 10) + " anos.");

// Exercício 3. Classifique cada valor como truthy ou falsy: 0, "0", "", "false", null, [], NaN, undefined, -1.

if(0)console.log("TRUTHY");                // XXXXXXXXXX
if("0")console.log("falsy");               // TRUTHY (STRING NÃO VAZIA!)
if("")console.log("falsy");                // ACERTEI
if("false")console.log("falsy");           // TRUTHY   (É UMA STRING COM TEXTO!)
if(null)console.log("trusty");             // FALSY
if([])console.log("falsy");                // TRUTHY (PEGADINHA CLÁSSICA)
if(NaN)console.log("falsy");               // ACERTEI
if(undefined)console.log("Truthy");        // ERREI
if(-1)console.log("Falsy")                 // TRUTHY (QUALQUER NÚMERO DIFERENTE DE 0)