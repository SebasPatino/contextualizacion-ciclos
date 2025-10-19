// for (let i = 0; i <= 5; i++) {
//     console.log(`Ciclo # ${i}`);
// }

let numero = parseInt(prompt("Ingrese un número"));

if (typeof numero === 'number') {
    for (let i = 1; i <= 10; i++) {
        let resultado = numero * i;

        if (resultado % 2 === 0){
            console.log(`${numero} x ${i} = ${resultado}`);
        }
    }

} else {
    console.log("Por favor, ingrese un valor válido.");
}


