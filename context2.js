console.log("Números primos del 1 al 100");

// for (let i = 1; i <= 100; i++) {

//     let primo = true;
    
//     for (let numero = 2; numero < i; numero++) {
//     if (i % numero === 0){
//         primo = false;
//         }
//     }

//     if (primo) {
//     console.log(i);
//     }

// }

for (let i = 2; i <= 100; i++) {
    if (esPrimo(i))
    console.log(`El número ${i}`);
}

// function esPrimo(numero) {
//     for (let i = 2; i < numero; i++) {
//         if (numero % i === 0) {
//             return false;
//         }
//     }
//     return true
// }

function esPrimo(numero) {
    let primo = true;
    for (let i = 2; i < numero; i++) {
        if (numero % i === 0) {
            primo = false;
        }
    }
    if (primo) {
        console.log(`El número ${numero} es primo`);
    }
}

