// Buscamos el elemento que tenga el atributo data-widget-name.
// El selector [data-widget-name] significa:
// "cualquier elemento que tenga este atributo".
const div = document.querySelector("[data-widget-name]");

// getAttribute lee el valor exacto del atributo indicado.
// En el HTML:
// <div data-widget-name="menu">...</div>
// Por eso devuelve "menu".
const widgetName = div.getAttribute("data-widget-name");
console.log(widgetName);

// Alternativa:
// Los atributos data-* tambien se pueden leer con dataset.
// data-widget-name se transforma a dataset.widgetName en camelCase.
console.log(div.dataset.widgetName);
