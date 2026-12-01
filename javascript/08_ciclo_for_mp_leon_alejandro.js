console.log('Ciclo for:');
for (let i = 1; i <= 5; i++) {
    console.log("Interacción número: " + i);
}

console.log('Cuenta regresiva apertura de la oficina de Carlos');
for (let i = 10; i >= 0; i--) {
    console.log('Faltan ' + i + ' segundos para la apertura de la oficina de Carlos');
}

console.log("Cuenta regresiva lanzamiento de la campaña de Ana");
for (let i = 10; i >= 0; i--) {
    if (i == 0) {
        console.log("Lanzamiento de la campaña de Ana");
    } else {
        console.log('Faltan ' + i + ' segundos para el lanzamiento de la campaña de Ana');
    }
}

console.log("Nivel de disponibilidad de Ana");
let disponibilidad = 50;
for (let i = 0; i <= 100; i += 10) {
    if (disponibilidad >= i) {
        console.log("Nivel de disponibilidad: " + i + "%");
    }
}

const consumoPorVisita = 10;
let totalConsumido = 0;
for (let visita = 1; visita <= 5; visita++) {
    totalConsumido += consumoPorVisita;
    console.log("Visita número: " + visita);
    console.log("Total consumido hasta el momento: " + totalConsumido + " unidades de presupuesto");
}
console.log("Total consumido: " + totalConsumido + " unidades");

console.log("Promedio de visitas diarias");
let totalVisitas = 0;
let dias = 7;
for (let dia = 1; dia <= dias; dia++) {
    let visitas = dia * 5 + 5;
    totalVisitas += visitas;
    console.log("Día " + dia + ": " + visitas + " visitas realizadas");
}
console.log("Total de visitas realizadas: " + totalVisitas);
console.log("Promedio de visitas por día: " + (totalVisitas / dias));

console.log("Evaluación de zonas inmobiliarias");
let seguras = 0;
let riesgosas = 0;
for (let zona = 1; zona <= 10; zona++) {
    if (zona % 2 === 0) {
        console.log("Zona " + zona + " es de alta demanda/riesgo");
        riesgosas++;
    } else {
        console.log("Zona " + zona + " es estable");
        seguras++;
    }
}
console.log("Total de zonas estables: " + seguras);
console.log("Total de zonas de alta demanda/riesgo: " + riesgosas);

console.log("Registro de visitas de Carlos");
let visitasRegistradas = [35, 60, 45, 80, 70, 90, 55];
let total = 0;
let visitasExitosas = 0;
for (let i = 0; i < visitasRegistradas.length; i++) {
    total += visitasRegistradas[i];
    console.log("Recorrido " + (i + 1) + ": " + visitasRegistradas[i] + " prospectos atendidos");
    if (visitasRegistradas[i] >= 50) {
        visitasExitosas++;
    } else {
        console.log("Recorrido " + (i + 1) + " no fue exitoso, se atendieron menos de 50 prospectos");
    }
}
console.log("Total de prospectos atendidos: " + total);
console.log("Número de recorridos exitosos: " + visitasExitosas);

console.log("Recorrer asesores con for...of");
const asesores = ["Carlos", "Ana", "Luis", "Sofía", "Diego"];
for (let asesor of asesores) {
    console.log("Asesor: " + asesor);
}

let propiedad = {
    nombre: "Villa Vista al Parque",
    presupuesto: 100,
    disponibilidad: 80,
    asesoresAsignados: ["Carlos", "Ana", "Luis"]
};
console.log("Recorrer propiedades del inmueble con for...in");
for (let clave in propiedad) {
    console.log(clave + ": " + propiedad[clave]);
    if (clave === "asesoresAsignados") {
        console.log("Asesores asignados a la propiedad:");
        for (let asesorAsignado of propiedad[clave]) {
            console.log("- " + asesorAsignado);
        }
    }
}

let campanas = [
    { nombre: "Campaña 1", ventas: 50, meta: 100, asesor: "Carlos" },
    { nombre: "Campaña 2", ventas: 30, meta: 80, asesor: "Ana" },
    { nombre: "Campaña 3", ventas: 70, meta: 90, asesor: "Luis" }
];

let exitosas = 0;
for (let campana of campanas) {
    let porcentaje = (campana.ventas / campana.meta) * 100;
    console.log(campana.nombre + " - " + campana.asesor + ": " + porcentaje.toFixed(2) + "% de ventas alcanzadas");
    if (porcentaje >= 90) {
        exitosas++;
    } else {
        console.log(campana.nombre + " - " + campana.asesor + ": No se alcanzó la meta de ventas");
    }
}
console.log("Número de campañas exitosas: " + exitosas);

console.log("Uso de break y continue");
for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        console.log("Se encontró el número 5, se detiene el ciclo");
        break;
    }
    console.log("Número: " + i);
}

for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        console.log("Se encontró el número 5, se omite esta iteración");
        continue;
    }
    console.log("Número: " + i);
}