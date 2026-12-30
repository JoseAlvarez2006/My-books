
const libro1 = {
    titulo: "cadaver exquisito",
    autor: "Agustina Bazterrica",
    anio: 2017,
    leido: false,
    calificacion: 5,
};



const libro2 = {
    titulo: "El cuarto mono",
    autor: "J.D Barker",
    anio: 2017,
    leido: false,
    calificacion: 5,
};


const libro3 = {
    titulo: "El imperio final",
    autor: "Brandon Sanderson",
    anio: 2006,
    leido: false,
    calificacion: 4.5,
};





// Impresiones consola
console.log("--------------------")

console.log(libro1.titulo)
console.log(libro1.autor)
console.log(libro1.anio)
console.log(libro1.leido)
console.log(libro1.calificacion)

console.log("--------------------")

console.log(libro2.titulo)
console.log(libro2.autor)
console.log(libro2.anio)
console.log(libro2.leido)
console.log(libro2.calificacion)

console.log("--------------------")


console.log(libro3.titulo)
console.log(libro3.autor)
console.log(libro3.anio)
console.log(libro3.leido)
console.log(libro3.calificacion)

libro1.calificacion = 4;
console.log(libro1.calificacion)