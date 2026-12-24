let nombre = prompt("¿Cual es tu nombre?:");
let apellido = prompt("¿Cual es tu apellido?:");
let edadTxt = prompt("¿Cual es tu edad?:");

let anio_nacimientoTxt = prompt("¿En que año naciste?:")

let edad = Number(edadTxt);
let nacimiento = Number(anio_nacimientoTxt);

let nombreYapellido = ("nombre" + "apellido");

let suma = edad + nacimiento;
let resta = nacimiento - edad;
let multiplicacion = edad * nacimiento;
let division = nacimiento / edad;

const mensaje = "Hola " + nombre + "si multiplicamos tu edad x el año en que naciste, nos da: " + multiplicacion + ". Pero si dividimos el año en que naciste por tu edad: " + division + " .";

console.log(mensaje);


