function calculeTotal(propiedades) {
    let propiedadesTotal = 0;

    for (let i = 0; i < propiedades.length; i++) {
        propiedadesTotal += propiedades[i].cantidad;
    }

    return propiedadesTotal;
}

let propiedad = [
    { cantidad: 10 },
    { cantidad: 20 },
    { cantidad: 15 }
];

let propiedadesDisponibles = calculeTotal(propiedad);

console.log("Total de propiedades:", propiedadesDisponibles);

console.log("---------------------------------------------------");

let campanas = [60, 30, 80, 50];

function calcularCampanasExitosas(campanas) {
    let exitosas = 0;

    for (let i = 0; i < campanas.length; i++) {
        if (campanas[i] > 50) {
            exitosas++;
        }
    }

    return exitosas;
}

let totalExitosas = calcularCampanasExitosas(campanas);

console.log("Campañas exitosas:", totalExitosas);

console.log("---------------------------------------------------");

let puntuaciones = [85, 40, 70, 55, 30, 95];

function contarAprobados(puntuaciones) {
    let aprobados = 0;

    for (let i = 0; i < puntuaciones.length; i++) {
        if (puntuaciones[i] >= 70) {
            aprobados++;
        }
    }
    return aprobados;
}

let totalAprobados = contarAprobados(puntuaciones);
console.log("Total de aprobados:", totalAprobados);

console.log("---------------------------------------------------");

let visitasAsesores = [80, 20, 40, 80, 90, 100];

function contarVisitasAprobadas(visitasAsesores) {
    let contador = 0;
    for (let i = 0; i < visitasAsesores.length; i++) {
        if (visitasAsesores[i] >= 50) {
            contador++;
        }
    }
    return contador;
}

let totalContador = contarVisitasAprobadas(visitasAsesores);
console.log("Total de visitas aprobadas:", totalContador);

console.log("---------------------------------------------------");

