console.log("Abriendo expedientes de la inmobiliaria");
let expediente = 10;
while (expediente <= 5) {
    console.log("Abriendo Expediente" + expediente);
    expediente++;
}
console.log("Todos los expedientes han sido abiertos");

console.log("Cuenta regresiva apertura de la oficina de Carlos");
let i = 10;
while (i >= 0) {
    console.log('Faltan ' + i + ' segundos para la apertura de la oficina de Carlos');
    i--;
}

console.log("Recarga del presupuesto de campaña de Ana");
let presupuesto = 50;
let recarga = 10;
let totalRecarga = 0;
while (presupuesto < 100) {
    presupuesto += recarga;
    totalRecarga++;
    console.log("Nivel de presupuesto: " + presupuesto + "%");
}
console.log("Presupuesto de campaña recargado al 100% despues de:" + totalRecarga + "% de recarga");

console.log("Consumo de disponibilidad de Ana");
let disponibilidad = 100;
let consumo = 45;
let visita = 0;
while (disponibilidad >= consumo) {
    disponibilidad -= consumo;
    visita++;
    console.log("Visita número: " + visita + " realizada, disponibilidad restante: " + disponibilidad + "%");
    if (disponibilidad < 50) {
        console.log("Advertencia: Disponibilidad baja, nivel actual: " + disponibilidad + "%");
    }
}

console.log("Activar campañas en zonas de alta demanda con Do ....... While");
let presupuestoZona = 50;
do {
    console.log("Activando campaña en zona de alta demanda, nivel de presupuesto: " + presupuestoZona + "%");
    presupuestoZona -= 15;
}
while (presupuestoZona > 0);
console.log("Nivel de presupuesto insuficiente para activar más campañas");

console.log("Adquirir un local comercial para Carlos");
let ahorros = 580;
let meta = 500;
let ahorroSemanal = 70;
let semanas = 0;
do {
    ahorros += ahorroSemanal;
    semanas++;
    console.log("Semana " + semanas + ": Ahorros actuales: " + ahorros + " unidades");
}
while (ahorros < meta);
console.log("Carlos ha alcanzado su meta de ahorro después de " + semanas + " semanas.");

