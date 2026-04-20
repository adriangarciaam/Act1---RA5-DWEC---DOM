// Este ejercicio esta resuelto dentro de 006insideNodeType.html porque el
// resultado depende del momento exacto en que se ejecuta el script inline.
//
// En el HTML original, el <script> esta dentro del <body>. Cuando se ejecuta,
// document.body.lastChild es el propio elemento <script>, y por eso:
//
// document.body.lastChild.nodeType === 1
//
// Si movieramos ese codigo aqui y lo cargaramos con defer desde el <head>,
// el script se ejecutaria despues de parsear el body completo. En ese caso,
// el ultimo hijo podria ser un nodo de texto por los saltos de linea, y el
// resultado ya no demostraria exactamente el mismo caso.
