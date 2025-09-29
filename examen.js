// 1. Repite 5 veces el animal de tu promo, separado por guiones
let animal = "Mono Rojo";
let resultado1 = "";
for (let i = 1; i <= 5; i++) {
    resultado1 += animal;
    if (i < 5) resultado1 += " - ";
}
document.write("1) " + resultado1 + "<br><br>");

// 2. Repite tu sección 10 veces, separado por comas
let seccion = "2do A";
let resultado2 = "";
for (let i = 1; i <= 10; i++) {
    resultado2 += seccion;
    if (i < 10) resultado2 += ", ";
}
document.write("2) " + resultado2 + "<br><br>");

// 3. Los 8 primeros múltiplos de 3
let resultado3 = "";
for (let i = 1; i <= 8; i++) {
    resultado3 += (i * 3);
    if (i < 8) resultado3 += " - ";
}
document.write("3) " + resultado3 + "<br><br>");

// 4. Múltiplos de 7 hasta 49
let resultado4 = "";
for (let i = 1; i <= 7; i++) {
    resultado4 += (i * 7) + " ";
}
document.write("4) " + resultado4 + "<br><br>");

// 5. Tabla de multiplicar del 6
document.write("5) Tabla del 6:<br>");
for (let i = 1; i <= 12; i++) {
    document.write("6 x " + i + " = " + (6 * i) + "<br>");
}
document.write("<br>");

// 6. Lista entre límites ingresados por el usuario
let limiteInferior = parseInt(prompt("Ingresa el límite inferior por favor :D :"));
let limiteSuperior = parseInt(prompt("Ahora ingresa el superior =):"));
let resultado6 = "";
for (let i = limiteInferior; i <= limiteSuperior; i++) {
    resultado6 += i + " ";
}
document.write("6) " + resultado6 + "<br><br>");

// 7. Lista de x números de un múltiplo y
let x = parseInt(prompt("Cuántos números quieres mostrar?"));
let y = parseInt(prompt("Y de qué múltiplo?"));
let resultado7 = "";
for (let i = 1; i <= x; i++) {
    resultado7 += (i * y) + " ";
}
document.write("7) " + resultado7 + "<br>");
