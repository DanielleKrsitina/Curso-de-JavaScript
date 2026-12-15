// 1 - Criando uma função
function minhaFuncao() {
    console.log("Testando")
}

minhaFuncao()
minhaFuncao()

const minhaFuncaoEmVariavel = function () {
    console.log("Função em variável")
}

minhaFuncaoEmVariavel();

function funcaoComParametro(txt) {
    console.log(`Imprimindo: ${txt}`)
}

funcaoComParametro("Imprimindo alguma coisa")

funcaoComParametro("outra função")

// 2 - return
const a = 10
const b = 20
const c = 30
const d = 40

function soma(n1, n2) {
    return n1 + n2
}

const resultado = soma(a, b);

console.log(resultado)

console.log(soma(c,d));

// 3 - Escopoo da função
let y = 10

function testandoEscopo() {
    let y = 20
    console.log(`Y dentro da função é: ${y}`)
}

testandoEscopo();

y = 15

console.log(`Y fora da função é: ${y}`)

testandoEscopo();

// 4 - Escopo aninhado
let m = 10

function escopoAninhado() {
    let m = 20

    if(true) {
        let m = 30

        if (true) {
            let m = 40

            console.log(m)
        }

        console.log(m)
    }

    console.log(m)
}

escopoAninhado();

console.log(m);

// 5 - arrow function
const testeArrow = () => {
    console.log("Esta é uma arrow function")
}

testeArrow()

const parOuImpar = (n) => {
    if(n % 2 === 0) {
        console.log("Par")
        return
    }

    console.log("Impar")
};

parOuImpar(5);

parOuImpar(10);


// exercícios

// function triplo(x){
//  return x * 3;
// }

// console.log(triplo(3))


// function subtrai(a, b){
//   return a - b;
// }

// console.log(subtrai(6, 2))

// function media(a, b, c) {
//   return (a + b + c) / 3
// }

// console.log(media(6, 8, 10))


// function saudacao(nome){
//   return `Olá, ${nome}!`
// }

// console.log(saudacao("Dani"))


// const triplo = (x) => x * 3;

// console.log(triplo(5))


// 6 - valor default
const customGreeting = (name, greet = "Olá") => {
    return `${greet}, ${name}`;
}

console.log(customGreeting("Danielle"));

console.log(customGreeting("Dani", "Bom dia"))

const repeatText = (text, repeat = 2) => {
    for(let i = 0; i < repeat; i++ ) {
        console.log(text);
    }
}

repeatText("testando")

repeatText("Agora repete 5 vezes")

// 7 - closure
function someFunction() {
    let txt = "Alguma coisa"

    function display() {
        console.log(text)
    }

    display()
}

someFunction();