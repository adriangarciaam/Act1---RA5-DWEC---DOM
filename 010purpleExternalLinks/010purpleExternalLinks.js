// Un enlace es externo si cumple dos condiciones:
// 1. Su href contiene "://".
// 2. Su href NO empieza por "http://internal.com".
//
// El selector a[href*="://"] selecciona enlaces cuyo href contiene "://".
// El selector :not([href^="http://internal.com"]) excluye los enlaces internos.
const links = document.querySelectorAll(
  'a[href*="://"]:not([href^="http://internal.com"])'
);

// Recorremos solo los enlaces externos encontrados y cambiamos su estilo inline.
// Se pide usar la propiedad style, por eso usamos link.style.color.
for (const link of links) {
  link.style.color = "purple";
}
