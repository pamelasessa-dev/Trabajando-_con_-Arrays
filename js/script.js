// Array extraño
const strangeArray = [
  "Zero",
  function () {
    alert("Hola soy una función en un array");
  },
  22,
  null,
  "Go lang",
  undefined,
  "Cobol",
  "I'm programmer",
  -2000,
  "Hello world",
  `One is ${1}`,
  { name: "Info", lastname: "last info" },
  () => true,
  function showNumbers() {
    return "1, 2, 3, 4";
  },
  "Another String",
  ["Hola mundo!"],
  "b is a letter",
  "JavaScript",
];

// Función que recibe por parámetro un array y muestra sus elementos en pantalla

function showList(array) {
  const container = document.getElementById("list");
  container.innerHTML = ""; //Limpia el contenido de esa lista antes de mostrar algo nuevo.

  // Más info de forEach => https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach
 
  array.forEach((element) => { //forEach recorre cada elemento del array recibido como parámetro.
    const li = document.createElement("li"); 
    li.appendChild(document.createTextNode(element)); 
    container.appendChild(li);
  });
}



document.addEventListener("DOMContentLoaded", (e) => {
  
  //  Filtrar solo strings 

  const texto = strangeArray.filter(elemento => typeof elemento === "string");

  // Para cada elemento del array typeof elemento devuelve el tipo de dato ("string", "number", "function", etc.).
  // Se compara con "string".
  // Si es verdadero: se queda en el nuevo array.
  // Si es falso: se descarta


  // Diferentes maneras de ordenar con sort

  // texto.sort() - Muestra primero las mayusculas y luego las minusculas

  texto.sort((a, b) => {
  if (a.toLowerCase() < b.toLowerCase()) return -1;
  if (a.toLowerCase() > b.toLowerCase()) return 1;
  return 0;
});
  
//toLowerCase(): forma de hacerlo manualmente convirtiendo todo a minúsculas (o mayúsculas) antes de comparar
//localeCompare:  Convierte ambos textos a minúsculas para que no importe si son mayúsculas o minúsculas, 
// en general respeta reglas de idioma (tildes, ñ, etc.).

  // texto.sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));


  // Mostrar elementos en pantalla
 

  showList(texto);  
});