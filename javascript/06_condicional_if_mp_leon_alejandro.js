const prompt = require('prompt-sync')();

console.log("Condicionales If");
let presupuesto = Number(prompt("Asesor cuánto presupuesto tiene el cliente?"));

if (presupuesto > 0) {
    console.log("Hay presupuesto para continuar la búsqueda");
}

console.log("Condicionales If-Else");
let propiedadesDisponibles = Number(prompt("Asesor cuántas propiedades disponibles hay?"));
if (propiedadesDisponibles > 0) {
    console.log("Hay propiedades disponibles para mostrar");
} else {
    console.log("No hay propiedades disponibles para mostrar");
}

console.log("Condicionales If-Else If-Else");
let zona = prompt("Asesor en qué zona está la propiedad?");
if (zona === "Norte") {
    console.log("Estás en la zona correcta");
} else if (zona === "Sur") {
    console.log("Estás en otra zona");
} else {
    console.log("No sé qué zona es esa");
}

console.log("Condicional If pero con operadores lógicos");
let presupuesto3 = 50;
let propiedades3 = 400;

if (presupuesto3 > 0 && propiedades3 > 0) {
    console.log("Hay presupuesto y propiedades para continuar la gestión");
} else {
    console.log("No hay presupuesto o propiedades para continuar la gestión");
}

console.log("Control de visitas de propiedades");
let presupuesto4 = 400;
let disponibilidad4 = 50;
let asesor_disponible = "si";
let cliente_disponible = "no";
let propiedad_ocupada = "no";

if (presupuesto4 >= 50 && disponibilidad4 >= 50 && asesor_disponible === "si" && cliente_disponible === "si" && propiedad_ocupada === "no") {
    console.log("Visita autorizada");

} else {
    if (presupuesto4 < 50) {
        console.log("No hay suficiente presupuesto para la operación");
    }
}
if (disponibilidad4 < 50) {
    console.log("No hay suficiente disponibilidad para la visita");
}
if (asesor_disponible === "no") {
    console.log("El asesor no está disponible para la visita");
}
if (cliente_disponible === "no") {
    console.log("El cliente no está disponible para la visita");
}
if (propiedad_ocupada === "si") {
    console.log("La propiedad está ocupada y no puede visitarse");
}

console.log("Campaña de ventas");

let ventasObjetivos = 200;
let ventasRealizadas = 150;
let presupuestoInicial = 1000;
let presupuestoGastado = 800;
let contratoPendiente = "si";
let oficinaCerrada = "no";
let bonificacion = 0;

let porcentajeCumplimiento = (ventasRealizadas / ventasObjetivos) * 100;
let presupuestoRestante = presupuestoInicial - presupuestoGastado;

console.log("Resultados de la campaña:");

if (porcentajeCumplimiento >= 90) {
    console.log("Meta cumplida con éxito");
} else if (porcentajeCumplimiento > 70 && porcentajeCumplimiento < 90) {
    console.log("Meta cumplida parcialmente");
} else if (porcentajeCumplimiento > 50 && porcentajeCumplimiento <= 70) {
    console.log("Meta regular, se requiere mejorar");
} else {
    console.log("Meta fallida");
}

console.log("Evaluación de bonificación por desempeño");

if (porcentajeCumplimiento >= 90 && presupuestoRestante >= 200) {
    bonificacion = 1000;
    console.log("Bonificación otorgada por desempeño excelente.");
} else {
    console.log("No se otorga bonificación por desempeño.");
}

console.log("Cierre de jornada en la oficina");

if (contratoPendiente === "no" && oficinaCerrada === "no") {
    console.log("Cierre normal de jornada en la oficina.");
} else if (contratoPendiente === "si" && oficinaCerrada === "no") {
    console.log("Cierre de jornada con precaución, hay un contrato pendiente.");
} else if (contratoPendiente === "no" && oficinaCerrada === "si") {
    console.log("Cierre de jornada con precaución, la oficina está cerrada.");
} else {
    console.log("Cierre de jornada con precaución, hay un contrato pendiente y la oficina está cerrada.");
}

console.log("Resumen de la campaña");
console.log("Ventas Objetivos:", ventasObjetivos);
console.log("Ventas Realizadas:", ventasRealizadas);
console.log("Porcentaje de Cumplimiento:", porcentajeCumplimiento.toFixed(2) + "%");
console.log("Presupuesto Inicial:", presupuestoInicial);
console.log("Presupuesto Consumido:", presupuestoGastado);
console.log("Presupuesto Restante:", presupuestoRestante);
console.log("Contrato Pendiente:", contratoPendiente);
console.log("Oficina Cerrada:", oficinaCerrada);
console.log("Bonificación Otorgada:", bonificacion);












