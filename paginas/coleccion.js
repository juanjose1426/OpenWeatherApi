async function Coleccion() {
  const root = document.getElementById("root");
  root.innerHTML = "";

  const titulo = document.createElement("h2");
  titulo.textContent = "Ciudades Aleatorias";

  const botonGenerar = document.createElement("button");
  botonGenerar.textContent = "🔄 Aleatorizar ciudades";
  botonGenerar.classList.add("c-agregar-btn");

  const contenedorLista = document.createElement("div");
  contenedorLista.classList.add("c-contenedor-lista");

  root.appendChild(titulo);
  root.appendChild(botonGenerar);
  root.appendChild(contenedorLista);

  const todasLasCiudades = [
    "Bogotá", "Medellín", "Cali", "Cartagena", "Barranquilla", "Pereira", "Santa Marta",
    "Lima", "Quito", "Buenos Aires", "Montevideo", "Santiago", "Ciudad de México",
    "Caracas", "La Paz", "Asunción", "San José", "New York", "London", "Tokyo", "Paris"
  ];

  async function generarAleatorias() {
    contenedorLista.innerHTML = "";

    const seleccionadas = [];
    while (seleccionadas.length < 3) {
      const ciudad = todasLasCiudades[Math.floor(Math.random() * todasLasCiudades.length)];
      if (!seleccionadas.includes(ciudad)) {
        seleccionadas.push(ciudad);
      }
    }

    for (const ciudad of seleccionadas) {
      const clima = await conexionClima(ciudad);
      if (!clima || !clima.name) continue;

      const icono = clima.weather[0].icon;
      const estado = clima.weather[0].description;
      const temp = clima.main.temp;

      const card = document.createElement("div");
      card.classList.add("c-lista-card");
      card.innerHTML = `
        <p>${clima.name}</p>
        <img src="https://openweathermap.org/img/wn/${icono}@2x.png" alt="${estado}">
        <p>${estado}</p>
        <p>${temp} °C</p>
      `;
      card.onclick = () => {
        vistaAnterior = "Coleccion";
        Detalle(clima.name);
      };

      contenedorLista.appendChild(card);
    }
  }

  botonGenerar.onclick = generarAleatorias;
  generarAleatorias();
}

