// document es un nodo especial: representa el documento completo.
// No es el elemento <html>; el elemento <html> esta dentro de document y se
// obtiene con document.documentElement.
console.log("document:", document);

// nodeType vale 9 porque document es un DOCUMENT_NODE.
// Esto demuestra que document es un Node, pero no un Element.
console.log("document.nodeType:", document.nodeType); // 9
console.log("Node.DOCUMENT_NODE:", Node.DOCUMENT_NODE); // 9

// document es la raiz de la jerarquia DOM, por eso no tiene padre.
console.log("document.parentNode:", document.parentNode); // null

// El primer elemento real del documento es <html>.
console.log("document.documentElement:", document.documentElement); // <html>

// En una pagina HTML, el objeto document pertenece a la clase HTMLDocument.
console.log("document.constructor.name:", document.constructor.name);

// La cadena de herencia es:
// HTMLDocument -> Document -> Node -> EventTarget
//
// Por eso todas estas comprobaciones dan true.
console.log("document instanceof HTMLDocument:", document instanceof HTMLDocument);
console.log("document instanceof Document:", document instanceof Document);
console.log("document instanceof Node:", document instanceof Node);
console.log("document instanceof EventTarget:", document instanceof EventTarget);

// Pero document no es una etiqueta HTML concreta.
// Por eso no hereda de Element ni de HTMLElement.
console.log("document instanceof Element:", document instanceof Element);
console.log("document instanceof HTMLElement:", document instanceof HTMLElement);
