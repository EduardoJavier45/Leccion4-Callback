// ============================================
// EJERCICIO 1: Validación de Números
// ============================================

function validarNumero(callback) {
    const valor = prompt("Por favor, ingrese un número:");
    
    // Validar si el valor es un número válido
    if (valor !== null && valor.trim() !== "" && !isNaN(valor)) {
        callback(true, valor);
    } else {
        callback(false, valor);
    }
}

// ============================================
// EJERCICIO 2: Sumatoria con Retraso
// ============================================

function calcular_y_avisar_despues(numero, callback) {
    // Calcular la sumatoria de números IMPARES entre 1 y el número ingresado
    let sumatoria = 0;
    
    for (let i = 1; i <= numero; i++) {
        if (i % 2 !== 0) { // Verificar si es impar
            sumatoria += i;
        }
    }
    
    // Esperar 5 segundos antes de ejecutar el callback
    setTimeout(() => {
        callback(sumatoria);
    }, 5000);
}

// ============================================
// EJERCICIO 3: Sumatorias Sucesivas y Errores
// ============================================

function calcular_y_avisar_dependiendo(numero, callback, callback_error) {
    // Calcular sumatorias sucesivas: 1 + (1+2) + (1+2+3) + ... + (1+2+...+numero)
    let resultadoTotal = 0;
    
    for (let i = 1; i <= numero; i++) {
        // Calcular la suma desde 1 hasta i
        let sumaActual = 0;
        for (let j = 1; j <= i; j++) {
            sumaActual += j;
        }
        resultadoTotal += sumaActual;
    }
    
    // Decidir qué callback ejecutar según el resultado
    if (resultadoTotal < 1000) {
        callback(numero, resultadoTotal);
    } else {
        callback_error(numero, resultadoTotal);
    }
}

// ============================================
// EJEMPLOS DE EJECUCIÓN
// ============================================

console.log("=".repeat(50));
console.log("EJEMPLOS DE CALLBACKS - CURSO FRONTEND");
console.log("=".repeat(50));

// -------------------------------------------
// EJEMPLO 1: Validación de Números
// -------------------------------------------
console.log("\n--- EJERCICIO 1: Validación de Números ---");

// Descomentar la siguiente línea para probar con prompt (requiere navegador)
/*
validarNumero((esValido, valor) => {
    if (esValido) {
        console.log("✓ Número válido: " + valor);
    } else {
        console.log("✗ Ud. ingresó caracteres incorrectos: " + valor);
    }
});
*/

// Simulación sin prompt (para pruebas en consola)
console.log("Simulando validación con número válido:");
const callbackValidacion = (esValido, valor) => {
    if (esValido) {
        console.log("✓ Número válido: " + valor);
    } else {
        console.log("✗ Ud. ingresó caracteres incorrectos: " + valor);
    }
};

// Simular entrada válida
console.log("Entrada: '42'");
if ('42' !== null && '42'.trim() !== "" && !isNaN('42')) {
    callbackValidacion(true, '42');
} else {
    callbackValidacion(false, '42');
}

// Simular entrada inválida
console.log("\nEntrada: 'abc'");
if ('abc' !== null && 'abc'.trim() !== "" && !isNaN('abc')) {
    callbackValidacion(true, 'abc');
} else {
    callbackValidacion(false, 'abc');
}

// -------------------------------------------
// EJEMPLO 2: Sumatoria con Retraso
// -------------------------------------------
console.log("\n--- EJERCICIO 2: Sumatoria con Retraso ---");
console.log("Calculando sumatoria de números IMPARES entre 1 y 10...");
console.log("(Esperando 5 segundos...)");

calcular_y_avisar_despues(10, (resultado) => {
    console.log(`El valor de la sumatoria es ${resultado}. Este resultado se obtuvo hace 5 segundos`);
});

// Otro ejemplo con número más grande
setTimeout(() => {
    console.log("\nCalculando sumatoria de números IMPARES entre 1 y 20...");
    console.log("(Esperando 5 segundos...)");
    
    calcular_y_avisar_despues(20, (resultado) => {
        console.log(`El valor de la sumatoria es ${resultado}. Este resultado se obtuvo hace 5 segundos`);
    });
}, 6000);

// -------------------------------------------
// EJEMPLO 3: Sumatorias Sucesivas y Errores
// -------------------------------------------
console.log("\n--- EJERCICIO 3: Sumatorias Sucesivas y Errores ---");

// Ejemplo con número pequeño (resultado < 1000)
console.log("\nPrueba 1: Número = 5");
console.log("Cálculo: 1 + (1+2) + (1+2+3) + (1+2+3+4) + (1+2+3+4+5)");
calcular_y_avisar_dependiendo(
    5,
    (numero, resultado) => {
        console.log(`✓ Las sumatorias sucesivas de ${numero} es ${resultado}`);
    },
    (numero, resultado) => {
        console.log(`✗ El número ${numero} sobrepasa el objetivo. Resultado: ${resultado}`);
    }
);

// Ejemplo con número mediano (resultado < 1000)
console.log("\nPrueba 2: Número = 10");
calcular_y_avisar_dependiendo(
    10,
    (numero, resultado) => {
        console.log(`✓ Las sumatorias sucesivas de ${numero} es ${resultado}`);
    },
    (numero, resultado) => {
        console.log(`✗ El número ${numero} sobrepasa el objetivo. Resultado: ${resultado}`);
    }
);

// Ejemplo con número grande (resultado >= 1000)
console.log("\nPrueba 3: Número = 15");
calcular_y_avisar_dependiendo(
    15,
    (numero, resultado) => {
        console.log(`✓ Las sumatorias sucesivas de ${numero} es ${resultado}`);
    },
    (numero, resultado) => {
        console.log(`✗ El número ${numero} sobrepasa el objetivo. Resultado: ${resultado}`);
    }
);

// Ejemplo con número más grande (resultado >= 1000)
console.log("\nPrueba 4: Número = 20");
calcular_y_avisar_dependiendo(
    20,
    (numero, resultado) => {
        console.log(`✓ Las sumatorias sucesivas de ${numero} es ${resultado}`);
    },
    (numero, resultado) => {
        console.log(`✗ El número ${numero} sobrepasa el objetivo. Resultado: ${resultado}`);
    }
);

// -------------------------------------------
console.log("\n" + "=".repeat(50));
console.log("NOTA: El Ejercicio 2 muestra resultados después de 5 seg");
console.log("=".repeat(50));
