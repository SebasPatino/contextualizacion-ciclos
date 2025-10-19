let bandera = 0;

while (true) {
    let entrada = prompt("Ingrese un número:");
    if (entrada == "a") {
        bandera = sumar(bandera, parseInt(entrada));
    } else if (entrada == "b") {
        bandera = restar(bandera, parseInt(entrada));
    } else {
        break;
    }

    console.log(bandera);
}

function sumar(anterior, nuevo) {
    return anterior += nuevo;
}

function restar (anterior, nuevo) {
    return anterior -= nuevo;
}

