# Lección 4 - Callbacks en JavaScript

Este proyecto contiene 3 ejercicios prácticos sobre el uso de **Callbacks** en JavaScript.

## 📁 Estructura del Proyecto

```
Leccion4-Callback/
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── callbacks.js
│   ├── img/
│   └── fonts/
├── index.html
└── README.md
```

## 📝 Ejercicios Implementados

### Ejercicio 1: Validación de Números
- **Función:** `validarNumero(callback)`
- **Descripción:** Valida si la entrada del usuario es un número válido
- **Comportamiento:**
  - Muestra un prompt para ingresar un número
  - Si es válido, ejecuta el callback con éxito
  - Si no es válido, ejecuta el callback con error

### Ejercicio 2: Sumatoria con Retraso
- **Función:** `calcular_y_avisar_despues(numero, callback)`
- **Descripción:** Calcula la sumatoria de números impares con un retraso
- **Comportamiento:**
  - Calcula la suma de todos los números IMPARES entre 1 y el número ingresado
  - Espera 5 segundos usando `setTimeout`
  - Ejecuta el callback mostrando el resultado

**Ejemplo:**
- Números impares entre 1 y 10: 1, 3, 5, 7, 9
- Sumatoria: 1 + 3 + 5 + 7 + 9 = 25

### Ejercicio 3: Sumatorias Sucesivas y Errores
- **Función:** `calcular_y_avisar_dependiendo(numero, callback, callback_error)`
- **Descripción:** Calcula sumatorias sucesivas y maneja dos callbacks según el resultado
- **Comportamiento:**
  - Calcula: 1 + (1+2) + (1+2+3) + ... + (1+2+...+numero)
  - Si el resultado < 1000: ejecuta `callback` (éxito)
  - Si el resultado ≥ 1000: ejecuta `callback_error` (advertencia)

**Ejemplo con numero=5:**
- 1 = 1
- 1+2 = 3
- 1+2+3 = 6
- 1+2+3+4 = 10
- 1+2+3+4+5 = 15
- **Total:** 1 + 3 + 6 + 10 + 15 = **35**

## 🚀 Cómo Usar

### Opción 1: Navegador (Recomendado)
1. Abre el archivo `index.html` en tu navegador
2. Abre la consola del navegador (F12)
3. Haz clic en los botones para ejecutar cada ejercicio
4. Observa los resultados en la consola

### Opción 2: Node.js (Consola)
1. Abre una terminal en la carpeta del proyecto
2. Ejecuta: `node assets/js/callbacks.js`
3. Los ejemplos automáticos se ejecutarán en la consola

## 💡 Conceptos Aprendidos

- ✅ **Callbacks:** Funciones que se pasan como argumentos a otras funciones
- ✅ **Validación de datos:** Uso de `isNaN()` para verificar números
- ✅ **Operaciones asíncronas:** Uso de `setTimeout()` para retrasos
- ✅ **Manejo de errores:** Callbacks diferentes según el resultado
- ✅ **Algoritmos:** Suma de números impares y sumatorias sucesivas

## 📌 Notas Importantes

- El Ejercicio 2 tiene un **retraso intencional de 5 segundos**
- Los mensajes se muestran tanto en **consola** como en **alertas**
- El código incluye **ejemplos de ejecución** para facilitar las pruebas
- Para el Ejercicio 1, se recomienda probarlo en el navegador con el botón

---

**Fecha:** 19 de enero de 2026  
**Curso:** Frontend - JavaScript Callbacks
