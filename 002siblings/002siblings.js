const elem = document.getElementById("elem");

// Pregunta 1:
// Si elem tiene algun hijo, elem.lastChild es literalmente el ultimo nodo hijo.
// Al ser el ultimo, no puede tener un hermano siguiente dentro del mismo padre.
// Por eso elem.lastChild.nextSibling siempre es null.
console.log("elem.lastChild:", elem.lastChild);
console.log("elem.lastChild.nextSibling:", elem.lastChild.nextSibling);
console.log(
  "elem.lastChild.nextSibling === null:",
  elem.lastChild.nextSibling === null
);

// Pregunta 2:
// No siempre es cierto que elem.children[0].previousSibling sea null.
// children[0] es el primer hijo que es ELEMENTO, pero previousSibling mira
// cualquier tipo de nodo: elementos, texto, comentarios, etc.
// En este HTML hay espacios y saltos de linea antes del primer <p>.
// Esos espacios crean un nodo de texto, y ese nodo de texto es el previousSibling.
console.log("elem.children[0]:", elem.children[0]);
console.log("elem.children[0].previousSibling:", elem.children[0].previousSibling);
console.log(
  "elem.children[0].previousSibling === null:",
  elem.children[0].previousSibling === null
);

// Si solo queremos mirar hermanos que sean elementos, usamos previousElementSibling.
// Como el primer <p> no tiene otro elemento antes, aqui si da null.
console.log(
  "elem.children[0].previousElementSibling === null:",
  elem.children[0].previousElementSibling === null
);
