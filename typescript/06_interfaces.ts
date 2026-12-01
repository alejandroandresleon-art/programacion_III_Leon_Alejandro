type Perfil = {
    nombre: string;
    edad: number;
    correo: string;
    activo: boolean;
};

const perfil1: Perfil = {
    nombre: "Juan",
    edad: 30,
    correo: "juan@example.com",
    activo: true
};

console.log(`Perfil 1: ${perfil1.nombre}, años ${perfil1.edad}, ${perfil1.correo}, ${perfil1.activo}`);

interface Producto {
    id: number;
    nombre: string;
    precio: number;
    disponible: boolean;
}

const producto1: Producto = {
    id: 1,
    nombre: "Mouse",
    precio: 10.99,
    disponible: true
};

console.log(`Producto 1: ${producto1.nombre}, precio ${producto1.precio}, disponible: ${producto1.disponible}`);

const producto2: Producto = {
    id: 2,
    nombre: "Monitor",
    precio: 300,
    disponible: false
};

console.log(`Producto 2: ${producto2.nombre}, precio ${producto2.precio}, disponible: ${producto2.disponible}`);

const productos: Producto[] = [producto1, producto2];
console.log("Lista de productos:");
productos.forEach((p) => {
    console.log(`- ${p.nombre}: $${p.precio}`);
});


