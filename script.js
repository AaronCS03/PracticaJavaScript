let nombre = prompt("¿Cuál es tu nombre?");
let nacimiento = prompt("¿En qué año naciste?");

nacimiento = parseInt(nacimiento);

const anoActual = 2025;

let edad = anoActual - nacimiento;

document.getElementById("resultado").textContent =
    `Hola, ${nombre}. Tienes ${edad} años.`;
