// Partimos de document.body porque <div> y <ul> son hijos directos del <body>.
// firstElementChild devuelve el primer hijo que sea ELEMENTO.
// Esto evita contar nodos de texto creados por espacios o saltos de linea.
const div = document.body.firstElementChild;
// Tambien serviria: const div = document.body.children[0];
// Tambien serviria: const div = document.querySelector("div");

// children devuelve solo hijos que son elementos.
// En este HTML, el <ul> es el segundo elemento hijo del <body>, por eso indice 1.
const ul = document.body.children[1];
// Tambien serviria: const ul = document.querySelector("ul");

// Los <li> son hijos elemento del <ul>.
// El segundo <li> esta en la posicion 1 porque los indices empiezan en 0.
const secondLi = ul.children[1];
// Tambien serviria: const secondLi = document.querySelectorAll("li")[1];

// Mostramos los nodos encontrados para comprobarlo en la consola del navegador.
console.log(div);
console.log(ul);
console.log(secondLi);
