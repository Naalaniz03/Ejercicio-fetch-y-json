// En este archivo no utilizamos el evento "DOMContentLoaded", ya que se colocó el atributo "defer" en la importación del script,
// que nos soluciona el problema de los elementos no cargados del DOM. Más info => https://www.w3schools.com/tags/att_script_defer.asp

const DATA_URL = "json/data.json"; // URL que contiene los datos que queremos mostrar

const container = document.getElementById("container"); // "Traemos" utilizando el DOM el div de id "container" para colocar la información en él

/**
 * Función que recibe por parámetro un array con los datos que se mostrarán en el DOM
 * Los datos se mostrarán dentro del div de id "container" y por cada ítem se está creando un nuevo párrafo donde se
 * imprime el campo "nombre" y el campo "apellido" separados por un espacio
 */
function showData(dataArray) {
  for (const item of dataArray) {
    container.innerHTML += `<p>${item.nombre} ${item.apellido}</p>`;
  }
}

// Fetch al archivo JSON y mostrar estudiantes
fetch(DATA_URL)
  .then(response => {
    if (!response.ok) {
      throw new Error("Error al cargar los datos");
    }
    return response.json();
  })
  .then(data => {
    showData(data);
  })
  .catch(error => {
    console.error("Hubo un problema con el fetch:", error);
  });
