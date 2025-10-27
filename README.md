![Custom badge](https://img.shields.io/badge/STATUS-Finalizado-color)

# 🏬 Sprint 2 IT Academy - Ejercicios de Manipulación de Datos de Películas (JavaScript)

Este repositorio contiene una colección de funciones en JavaScript diseñadas para practicar la manipulación de arrays de objetos, específicamente un conjunto de datos de películas, a la vez que se adentra en el concepto de **testing** permitiendo practicar con él. Las funciones se centran en el uso de métodos de arrays como `map`, `filter`, `reduce`, y `sort` para realizar operaciones comunes de procesamiento de datos.

## Tabla de contenidos
1. [📄 Requisitos](#-requisitos)
2. [🛠️ Instalación](#️-instalación)
3. [🧪 Ejecución de Tests](#-ejecución-de-tests)
4. [📁 Estructura del Proyecto](#-estructura-del-proyecto)
5. [🚀 Funciones Implementadas](#-funciones-implementadas)
6. [🧪 Pruebas Unitarias con Jest](#-pruebas-unitarias-con-jest)
7. [💻 Tecnologías usadas](#-tecnologías-usadas)
8. [🤝 Contribuciones y Contacto](#-contribuciones-y-contacto)

## 📄 Requisitos
Este proyecto se puede ejecutar directamente en cualquier navegador web moderno, ya que solo utiliza archivos HTML y JavaScript.
* **Navegador web moderno** (Chrome, Firefox, Edge, Safari, etc.)
* (Opcional, pero recomendado) **Live server** o similar para servir los archivos localmente.
* Este proyecto utiliza **Jest** como su framework de pruebas. Necesitarás tener Node.js y npm (Node Package Manager) instalados en tu sistema.
## 🛠️ Instalación
Sigue estos pasos para clonar el repositorio e instalar las dependencias necesarias.

1. Accede a la carpeta local donde quieres clonar el repositorio.
2. Clona el repositorio con la terminal bash:
```bash
$ git clone https://github.com/JEspinosa1770/Sprint3-Testing
```
3. Ves a la carpeta del proyecto:
```bash
$ cd Sprint3-Testing
```
4. Si no lo tienes ya instalado, instala las dependencias del proyecto:
```bash
$ npm install
```
## 🧪 Ejecución de Tests
Una vez que las dependencias estén instaladas, puedes ejecutar las pruebas unitarias para verificar la funcionalidad de todas las funciones definidas en `films.js`.

Para ejecutar el conjunto completo de tests:
```bash
$ npm run test:watch
```
Este comando ejecutará los tests definidos en films.spec.js y mostrará los resultados en pantalla, ejecutando `test-results.html` en el navegador.

## 📁 Estructura del Proyecto

El proyecto consta principalmente de los archivos:

1. `index.html`: Con la estructura básica de html. Solo usado durante el desarrollo, para ver resultados de ```console.log()```.
1.  `index.js`: Contiene todas las funciones de JavaScript que implementan los ejercicios.
3. `test-results.html`: Presenta el resultado de los tests llevados a cabo por `films.spec.js`.
2.  `films.spec.js`: Contiene las pruebas unitarias (tests) utilizando **Jest** para verificar la correcta implementación de cada función.
3.  `data.js`: (Asumido, ya que se requiere en `index.js`) Contiene el array de objetos de películas que se utiliza como conjunto de datos.
4. Archivos auxiliares de configuración, como `package.json`, `junit.xml`, librerías y dependencias de npm, etc.

---

## 🚀 Funciones Implementadas

A continuación, se describen las funciones disponibles en `index.js`, que operan sobre un array de objetos de películas.

### 🎬 *Ejercicio 1*
**Función:** `getAllDirectors(array)`

**Descripción:** Obtiene un array con los nombres de todos los directores.

**Métodos usados:** `map`

**Comentarios:** Su test comprueba:
* que sea una función ✅
* que devuelve un array ✅
* que el array devuelto es un nuevo array ✅
* que el array devuelto tiene la misma longitud que el original ✅

### 🎬 *Ejercicio 2*
**Función:** `getMoviesFromDirector(array, director)`

**Descripción:** Filtra y devuelve un array de películas dirigidas por un director específico.

**Métodos usados:** `filter`

**Comentarios:** Su test comprueba:
* que sea una función ✅
* que devuelve un array ✅
* que el array devuelto es un nuevo array ✅
* que el array devuelto contiene las películas del director ✅

### 🎬 *Ejercicio 3*
**Función:** `moviesAverageOfDirector(array, director)`

**Descripción:** Calcula la puntuación promedio (`score`) de las películas de un director dado, redondeado a dos decimales.

**Métodos usados:** `reduce`

**Comentarios:** Su test comprueba:
* que sea una función ✅
* que devuelve un número ✅
* que el valor devuelto no es NaN ✅
* que devuelve la puntuación media (con dos decimales) de las películas del director ✅

### 🎬 *Ejercicio 4*
**Función:** `orderAlphabetically(array)`

**Descripción:** Ordena alfabéticamente los títulos de las películas y devuelve solo los títulos de las **primeras 20** películas.

**Métodos usados:** `sort`, `slice`, `map`

**Comentarios:** Su test comprueba:
* que sea una función ✅
* que devuelve un array ✅
* que el array devuelto es nuevo ✅
* que el array devuelto solo contiene el título de las películas ✅
* si el array tiene menos de 20 películas, lo devuelve entero ✅
* que los títulos deben estar ordenados alfabéticamente ✅
* que solo devuelve los primeros 20 títulos ✅

### 🎬 *Ejercicio 5*
**Función:** `orderByYear(array)`

**Descripción:** Ordena las películas primero por el año de lanzamiento (ascendente) y luego alfabéticamente por título.

**Métodos usados:** `sort`

**Comentarios:** Su test comprueba:
* que sea una función ✅
* que devuelve un array ✅
* que el array devuelto es nuevo ✅
* que debe devolver el elemento en una matriz de un solo elemento ✅
* que el array estará ordenado por año en orden ascendente ✅
* que los títulos del mismo año estarán ordenados alfabéticamente ✅

### 🎬 *Ejercicio 6*
**Función:** `moviesAverageByCategory(array, category)`

**Descripción:** Calcula la puntuación promedio de las películas que pertenecen a una categoría (`genre`) específica. Previo a la codificación de la función debe codificarse su test, decidiendo qué va a probar el test y cómo lo va a hacer.

**Métodos usados:** `filter`, `reduce`

**Comentarios:** **He decidido** que este test compruebe:
* que sea una función ✅
* que debe devolver un número si ```category``` no está vacío ✅
* que debe devolver un null si `category` está vacío ✅
* que debe devolver un cero si `category` no está en la base de datos ✅
* que debe devolver la puntuación media de la categoría ✅
Para ello, he creado un array de pruebas con datos de tres películas que será el usado para los test.
![Datos de prueba test de función moviesAverageByCategory](./images/mock_data_exercise_6.jpg)
El código del test puede verse [mas adelante](#test-ejercicio-6)

### 🎬 *Ejercicio 7*
**Función:** `hoursToMinutes(array)`

**Descripción:** Devuelve un array de películas, convirtiendo la propiedad `duration` (ej: "1h 30min") a su valor total en minutos (ej: 90).

**Métodos usados:** `map`, RegEx

**Comentarios:** Su test comprueba:
* que sea una función ✅
* que devuelve un array ✅
* que el array devuelto es nuevo ✅
* que debe devolver un array de películas con la duración como número ✅
* que debe devolver un array de películas con la correcta duración para una película de 31 minutos ✅
* que debe devolver un array de películas con la correcta duración para una película de 5h 41min minutos (341 minutos) ✅
* que debe devolver un array de películas con la correcta duración para una película de 2h (120 minutos) ✅

### 🎬 *Ejercicio 8*
**Función:** `bestFilmOfYear(array, year)`

**Descripción:** Devuelve un array que contiene **solo la mejor película** (la de mayor `score`) de un año determinado.

**Métodos usados:** `filter`, `sort`

**Comentarios:** Su test comprueba:
* que sea una función ✅
* que devuelve un array ✅
* que el array devuelto es nuevo ✅
* que debe devolver la mejor película de un determinado año ✅
A este test me ha parecido conveniente **añadir una prueba más**:
* _que debe devolver un array vacío si el año no está en la base de datos_ ✅

---

## 🧪 Pruebas Unitarias con Jest

El archivo `films.spec.js` contiene los tests unitarios para garantizar que todas las funciones cumplen con sus requisitos. 
Para el **Ejercicio 6** (`moviesAverageByCategory`), primero se definió el test, que sirvió como guía para la posterior implementación de la función.

### Test Ejercicio 6

El siguiente fragmento de código de `films.spec.js` demuestra cómo se prueba la función `moviesAverageByCategory`:

```javascript
describe('Function "moviesAverageByCategory"', () => {
    // ... datos de prueba (testArr) ...
    
    it('should be declared', () => {
        expect(typeof moviesAverageByCategory).toBe('function');
    });

    it('should return a number if the input is a not empty string', () => {
        expect(typeof moviesAverageByCategory(testArr, 'War')).toBe('number')
    });

    it('should return a null if the input is a empty string', () => {
        expect(moviesAverageByCategory(testArr, '')).toBeNull();
    });

    it('should return a 0 if the category does not exist', () => {
        expect(moviesAverageByCategory(testArr, 'Slasher')).toBe(0);
    });

    it('should return the average by category', () => {
        // En los datos de prueba, la media de 'Drama' es (7+8+9)/3 = 8
        expect(moviesAverageByCategory(testArr, 'Drama')).toBeCloseTo(8, 2)
    });
});
```

## 💻 Tecnologías usadas

* **HTML5**
* **JavaScript (ES6+)** 
* **Jest** 
* **Datos mockeados** 

## 🤝 Contribuciones y Contacto
Este proyecto ha sido desarrollado por **Jordi Espinosa** como parte de unos ejercicios sobre testing.

Cualquier sugerencia o consulta, contactad con: **[JEspinosa](https://github.com/JEspinosa1770)**


