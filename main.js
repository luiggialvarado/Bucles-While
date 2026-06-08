//const document = document.getElementById("");

//BUCLES WHILE:
// 1-- SUMA DE NUMEROS ITERATIVA
// - Mediante prompt,  te piden dos números y te muestra la suma
// - Te pregunta después: “¿quieres continuar (S/N)?”
// - Si es que sí, vuelves a preguntar los números y sumarlos
// - Si es que no, sales del bucle y te despides.

let continuar = "S";

while (continuar === "S") {
  // El bucle continuara mientras el usuario escriba "S"
  let num1 = Number(prompt("Dame el primer número"));
  let num2 = Number(prompt("Dame otro número"));

  let suma = num1 + num2;

  //alert("la suma es: " + suma); // MUESTRA UNA ALERTA CON EL RESULTADO
  document.getElementById("resultado1").innerHTML +=
    `La suma es: ${suma} <br>`;
  continuar = prompt("Quieres realizar otra suma? (S/N)").toUpperCase(); // Uso toUpperCase para que convierta a mayuscula en caso de que el usuario la ponga en minuscula
}
//alert("Hasta luego 👋🏻")
document.getElementById("resultado1").innerHTML += "Hasta luego 👋🏻 <br>"; //cuando sale del while muestra este mensaje

//----------------------------------------
//2-- NUMEROS POSITIVOS/NEGATIVOS
//En un bucle, pides números al usuario hasta que escriba un número negativo. (Damos en este caso el 0 como número positivo)
//EXTRA: añadir ACUMULADOR que dé al final la suma total de todos los números introducidos
//EXTRA2: añadir CONTADOR que nos diga cuántas vueltas ha dado el bucle while (cantidad de números introducidos por el usuario)

let numero;
let suma = 0;
let contador = 0;
numero = Number(prompt("Dame un número")); // Pide un número al usuario para iniciar el bucle, si el número es negativo el bucle no se ejecutará ni una sola vez, si es positivo o 0 se ejecutará y seguirá pidiendo números hasta que el usuario introduzca un número negativo

while (numero >= 0) {
  suma += numero; // suma = suma + numero
  contador++; // contador = contador + 1
  numero = Number(prompt("Dame otro número")); // Vuelve a pedir un número al usuario para que el bucle continue o termine dependiendo de si es positivo o negativo
}
document.getElementById("resultado2").innerHTML +=
  `La suma total es: ${suma} <br>`;
document.getElementById("resultado2").innerHTML +=
  `Cantidad de números introducidos: ${contador} <br>`;
