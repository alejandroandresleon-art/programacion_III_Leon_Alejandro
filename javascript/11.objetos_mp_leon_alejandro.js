let nombre = "Carlos";
let edad = 35;
let zona = "Zona Norte";
let presupuesto = 100;
let averiada = false;

let propiedad = {
    nombre: "Carlos",
    edad: 35,
    zona: "Zona Norte",
    presupuesto: 100,
    averiada: false,
};

console.log("Información de la propiedad asignada.");
console.log("Nombre del asesor: " + propiedad.nombre);
console.log("Edad del asesor: " + propiedad["edad"]);
console.log("Zona principal: " + propiedad.zona);

let inventarioPropiedad = {
    llaves: 1,
    carpetas: 5,
    visitasProgramadas: 8,
};
let resultado = 0;
for (let i in inventarioPropiedad) {
    resultado += inventarioPropiedad[i];
}
console.log("total de elementos: " + resultado);






