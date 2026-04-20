// Seleccionamos la tabla completa para poder acceder a sus filas y celdas.
const table = document.querySelector("table");

// table.rows contiene las filas <tr> de la tabla.
// En una diagonal principal, la fila y la columna tienen el mismo indice:
// fila 0 -> celda 0, fila 1 -> celda 1, fila 2 -> celda 2, etc.
for (let i = 0; i < table.rows.length; i++) {
  // cells contiene las celdas <td> de esa fila.
  // Por eso rows[i].cells[i] selecciona 1:1, 2:2, 3:3, 4:4 y 5:5.
  const td = table.rows[i].cells[i];

  // Se pide pintar la celda con style.backgroundColor.
  td.style.backgroundColor = "red";
}
