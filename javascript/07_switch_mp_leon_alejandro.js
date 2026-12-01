let zona = 4;
switch (zona) {
    case 1:
        console.log("Estás en la zona Norte");
        break;
    case 2:
        console.log("Estás en la zona Sur");
        break;
    case 3:
        console.log("Estás en la zona Centro");
        break;
    case 4:
        console.log("Estás en la zona de Alejandro");
        break;
    default:
        console.log("No sé qué zona es esa");
}

let asesor = "Carlos";
switch (asesor) {
    case "Carlos":
    case "Ana":
        console.log("¡Hola Carlos y Ana! ¿Preparados para cerrar ventas?");
        break;
    case "Luis":
        console.log("¡Hola Luis! ¿Listo para mostrar propiedades?");
        break;
    default:
        console.log("No reconocemos a este asesor, ¡ten cuidado!");
}

let disponibilidad = 50;
switch (true) {
    case (disponibilidad > 0 && disponibilidad <= 25):
        console.log("Tienes poca disponibilidad para visitas.");
        break;
    case (disponibilidad > 25 && disponibilidad <= 50):
        console.log("Tienes algo de disponibilidad para visitas.");
        break;
    case (disponibilidad > 50 && disponibilidad <= 75):
        console.log("Tienes suficiente disponibilidad para visitas.");
        break;
    case (disponibilidad > 75 && disponibilidad <= 100):
        console.log("Tu disponibilidad es alta, ¡aprovecha para agendar!");
        break;
    default:
        console.log("No tienes suficiente disponibilidad para continuar las visitas.");
}

console.log("Calculadora");
let numero1 = 10;
let numero2 = 5;
let operacion = "multiplicacion";
let resultado;
switch (operacion) {
    case "suma":
        resultado = numero1 + numero2;
        console.log("Resultado de la suma:", resultado);
        break;
    case "resta":
        resultado = numero1 - numero2;
        console.log("Resultado de la resta:", resultado);
        break;
    case "multiplicacion":
        resultado = numero1 * numero2;
        console.log("Resultado de la multiplicación:", resultado);
        break;
    case "division":
        if (numero2 !== 0) {
            resultado = numero1 / numero2;
            console.log("Resultado de la división:", resultado);
        } else {
            console.log("Error: No se puede dividir entre cero.");
        }
        break;
    default:
        console.log("Operación no reconocida.");
} 

