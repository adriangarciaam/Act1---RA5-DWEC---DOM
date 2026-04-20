// La tabla con id="age-table".
// getElementById es directo porque los id deben ser unicos en el documento.
const ageTable = document.getElementById("age-table");
console.log("Tabla age-table:", ageTable);

// Todos los elementos label dentro de la tabla.
// Buscamos desde ageTable, no desde document, para obtener solo los label
// que estan dentro de esa tabla. Deben salir 3.
const labelsInTable = ageTable.querySelectorAll("label");
console.log("Labels dentro de la tabla:", labelsInTable);

// El primer td en la tabla, con la palabra "Edad:".
// querySelector devuelve solo la primera coincidencia dentro de ageTable.
const firstTd = ageTable.querySelector("td");
console.log("Primer td de la tabla:", firstTd);

// El form con name="search".
// document.forms permite acceder a los formularios por su atributo name.
const searchForm = document.forms.search;
console.log('Formulario name="search":', searchForm);

// El primer input en ese formulario.
// Buscamos dentro de searchForm para no mezclar inputs de otros formularios.
// querySelector("input") devuelve el primer input que encuentre.
const firstInput = searchForm.querySelector("input");
console.log("Primer input del formulario:", firstInput);

// El ultimo input en ese formulario.
// querySelectorAll devuelve todos los input del formulario.
// El ultimo esta en length - 1 porque los indices empiezan en 0.
const inputsInSearchForm = searchForm.querySelectorAll("input");
const lastInput = inputsInSearchForm[inputsInSearchForm.length - 1];
console.log("Ultimo input del formulario:", lastInput);
