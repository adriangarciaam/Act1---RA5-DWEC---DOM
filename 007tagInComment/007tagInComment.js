const body = document.body;

// body.tagName devuelve el nombre de la etiqueta del elemento body.
// En HTML los tagName se devuelven en mayusculas, por eso da "BODY".
//
// Construimos este string:
// "<!--" + "BODY" + "-->"  =>  "<!--BODY-->"
body.innerHTML = "<!--" + body.tagName + "-->";

// Al asignar ese string a innerHTML, el navegador lo interpreta como HTML.
// Como el texto esta entre <!-- y -->, no crea texto visible, crea un nodo
// de tipo comentario.
//
// Despues de la asignacion, el primer hijo del body es ese comentario:
// <!--BODY-->
//
// En los nodos comentario, la propiedad data contiene solo el contenido del
// comentario, sin los marcadores <!-- y -->. Por eso el alert muestra "BODY".
alert(body.firstChild.data);
