// Usamos un texto que parece HTML para que se vea la diferencia.
// Si text fuera "Hola" sin etiquetas, los tres resultados visuales parecerian iguales.
const text = "<b>Hola</b>";
const elem = document.getElementById("elem");

// Esta funcion solo crea cajas de ejemplo para ver los tres resultados
// en la pagina. No cambia la respuesta del ejercicio.
function createExample(title) {
  const titleElement = document.createElement("p");
  titleElement.textContent = title;

  const example = document.createElement("div");
  example.style.border = "1px solid black";
  example.style.margin = "8px 0";
  example.style.padding = "8px";

  document.body.append(titleElement, example);

  return example;
}

// elem esta vacio, como dice el enunciado.
//
// append(document.createTextNode(text)) crea un nodo de texto y lo mete dentro
// de elem. Los nodos de texto no interpretan etiquetas HTML.
//
// Con text = "<b>Hola</b>", el navegador muestra literalmente <b>Hola</b>.
elem.append(document.createTextNode(text));

const textNodeExample = createExample("append(document.createTextNode(text))");
textNodeExample.append(document.createTextNode(text));

// innerHTML interpreta el string como codigo HTML.
// Por eso "<b>Hola</b>" se convierte en un elemento <b> y se ve en negrita.
// Entonces innerHTML = text NO hace exactamente lo mismo que las otras dos.
const innerHTMLExample = createExample("innerHTML = text");
innerHTMLExample.innerHTML = text;

// textContent reemplaza el contenido del elemento por texto literal.
// No interpreta etiquetas HTML, igual que createTextNode.
//
// Como el elemento del enunciado esta vacio, estas dos formas son equivalentes:
// elem.append(document.createTextNode(text))
// elem.textContent = text
const textContentExample = createExample("textContent = text");
textContentExample.textContent = text;

// En la consola se ve que createTextNode y textContent escapan las etiquetas
// como texto, mientras que innerHTML conserva/interpreta la etiqueta <b>.
console.log("createTextNode:", textNodeExample.innerHTML);
console.log("innerHTML:", innerHTMLExample.innerHTML);
console.log("textContent:", textContentExample.innerHTML);
