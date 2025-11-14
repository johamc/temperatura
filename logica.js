let celsius = prompt("Digite por favor la temperatura: ");

// Mientras NO sea un número válido, volver a pedirlo isNaN(celsius) → no es un número
while (isNaN(celsius) || celsius === "" || celsius === null) { 
    alert("❌ Error: Debe ingresar un número válido.");
    celsius = prompt("Digite por favor la temperatura: ");
}

celsius = parseFloat(celsius);

let fahrenheit = (1.8 * celsius) + 32;
let kelvin = 273.5 + celsius;


alert("Hola, la temperatura en Fahrenheit es: " + fahrenheit + 
         " y en Kelvin es: " + kelvin);