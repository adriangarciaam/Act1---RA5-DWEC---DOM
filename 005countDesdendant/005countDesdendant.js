// Seleccionamos todos los <li> del documento para analizarlos uno por uno.
const items = document.querySelectorAll("li");

for (const item of items) {
  // item.textContent no sirve para la primera pregunta porque incluiria
  // tambien el texto de todos los <li> anidados.
  //
  // Por eso usamos childNodes y nos quedamos solo con los nodos de texto
  // directos del <li>. Asi obtenemos "Animales", "Mamiferos", etc.,
  // sin el texto del subarbol.
  const text = Array.from(item.childNodes)
    .filter((node) => node.nodeType === Node.TEXT_NODE)
    .map((node) => node.textContent.trim())
    .join("")
    .trim();

  // querySelectorAll("li") ejecutado sobre un <li> busca todos los <li>
  // descendientes que hay dentro de el, aunque esten varios niveles mas abajo.
  // No cuenta el propio item, solo sus descendientes.
  const nestedItemsCount = item.querySelectorAll("li").length;

  // Mostramos el texto directo y el numero de <li> anidados.
  console.log(`${text}: ${nestedItemsCount}`);
}
