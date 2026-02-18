// 1. Mostrar cómo acceder a estos objetos en la consola

// Math.abs(num) -> devuelve el valor absoluto de un número (lo hace positivo si es que es negativo)
console.log('--- Math.abs() ---');
console.log(Math.abs(-5));
console.log(Math.abs(5));
console.log(Math.abs(-3.14));
console.log(Math.abs(Math.PI));

// Math.round(num) Redondea al entero mas cercano
console.log('\n--- Math.round() ---');
console.log(Math.round(4.3));
console.log(Math.round(4.5));
console.log(Math.round(4.99));

// Math.ceil(num) -> ceiling -> redondea SIEMPRE hacia el entero superior
console.log('\n--- Math.ceil() ---');
console.log(Math.ceil(4.1));
console.log(Math.ceil(4));
console.log(Math.ceil(-4.1));

// Math.floor(num) Redondea SIEMPRE hacia el entero inferior o anterior
console.log('\n--- Math.floor() ---');
console.log(Math.floor(4.9));
console.log(Math.floor(4.1));
console.log(Math.floor(-4.1));

// 2. Math.random(), Math.pow(), Math.sqrt()
// Math.random() Genera un número decimal entre 0 (inclusive) y 1 (no inclusive)
console.log('\n--- Math.random() ---');
console.log(Math.random());

// Cómo generar números aleatorios dentro de un rango:
// Número aleatorio entre 1 y 10 (inclusive)
const numeroAleatorio = Math.floor(Math.random() * 10) + 1; // 10.9999 -> 10.
const otroNumeroAleatorio = Math.floor(Math.random() * (100 - 90) + 90); // Numero entero entre 90 y 100 (100 no incluido)
const otroNumeroAleatorio100 = Math.floor(Math.random() * (100 - 90 + 1) + 90); // Numero entero entre 90 y 100 (100 incluido)
console.log(numeroAleatorio);
console.log('otro', otroNumeroAleatorio);
console.log('otro100', otroNumeroAleatorio100);

// Math.pow(base, exponente) Eleva la base al exponente (potencia)
console.log('\n--- Math.pow() ---');
console.log(Math.pow(2, 3)); // Calcula 2 elevado a 3
console.log(2 ** 3); // equivalente con operador de potencia
console.log(Math.pow(5, 2));

// Math.sqrt(num) calcula la raiz cuadrada de un numero
console.log('\n--- Math.sqrt() ---');
console.log(Math.sqrt(9));
console.log(Math.sqrt(25));
console.log(Math.sqrt(13));

// 3. Explicar indexOf(), lastIndexOf(), includes(), startsWith(), endsWith()
// indexOf() Devuelve la posición (índice) de la primera ocurrencia de un caracter o subcadena
console.log('\n--- indexOf() ---');
const texto = 'Soy un texto';
console.log(texto.indexOf('o'));
console.log(texto.indexOf(' '));
console.log(texto.indexOf('z')); // Devuelve -1 cuando no hay coincidencias

// lastIndexOf() Devuelve la posicion de la ultima ocurrencia de un caracter
console.log('\n--- lastIndexOf() ---');
console.log(texto.lastIndexOf('o'));

// includes() Devuelve true si la cadena contiene el caracter o subcadena especificado
console.log('\n--- includes() ---');
console.log(texto.includes('texto'));
console.log(texto.includes('mundo'));

// startsWith() Devuelve true si la cadena comienza con el caracter o subcadena especificado
console.log('\n--- startsWith() ---');
console.log(texto.startsWith('S'));
console.log(texto.startsWith('Soy'));
console.log(texto.startsWith('Hola'));

// endsWith() Devuelve true si la cadena termina con el caracter o subcadena especificado
console.log('\n--- endsWith() ---');
console.log(texto.endsWith('texto'));
console.log(texto.endsWith('mundo'));
console.log(texto.endsWith('o'));

// 4. Mostrar como buscar palabras dentro de un texto
console.log('\n--- Buscar palabras dentro de un texto ---');
const frase = 'Hola amigo, bienvenido a mi mundo con mi amigo';
console.log(frase.indexOf('mundo'));
console.log(frase.lastIndexOf('amigo'));

// 5. Mostrar toUpperCase(), toLowerCase(), trim(), replace(), replaceAll()
// toUpperCase() convierte toda la cadena a mayúsculas
console.log('\n--- toUpperCase() ---');
console.log(texto.toUpperCase());

// toLowerCase() convierte toda la cadena a minúsculas
console.log('\n--- toUpperCase() ---');
console.log(texto.toLowerCase());

// trim() Elimina espacios en blanco al inicio y fin de la cadena
console.log('\n--- trim() ---');
const exagerado = '                  jiji                    ';
console.log(exagerado);
console.log(exagerado.trim());

// replace() reemplaza la primera ocurrencia de un caracter o subcadena
console.log('\n--- replace() ---');
console.log(texto.replace('texto', 'amigo'));

// replaceAll() reemplaza TODAS las ocurrencias de un caracter o subcadena
console.log('\n--- replaceAll() ---');
console.log(texto.replaceAll('o', 'z'));
console.log(texto.replaceAll(' ', '/'));

// 6. Explicar slice(), substring(), split(), concat()
// slice() Extrae una seccion de una cadena y devuelve una nueva cadena
console.log('\n--- slice() ---');
console.log(texto.slice(3));
console.log(texto.slice(-5));

// substring() Extrae una seccion de una cadena y devuelve una nueva cadena
console.log('\n--- substring() ---');
console.log(texto.substring(0, 3));
console.log(texto.substring(4));
console.log(texto.substring(1, 2));

// split() divide una cadena en un array de cadenas
console.log('\n--- split() ---');
console.log(texto.split(''));
console.log(texto.split('').reverse().join('')); // invertir un texto
console.log(texto.split(' '));

// concat() une dos o mas cadenas
console.log('\n--- concat() ---');
console.log(texto.concat(' ', 'muy ', 'lindo', '.'));
