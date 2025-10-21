let ciudadesOriginales = [];

function PaginaOriginal() {
  const root = document.getElementById("root");
  root.innerHTML = "";

  const titulo = document.createElement("h2");
  titulo.textContent = "Ciudades Personalizadas";

  const inputCiudad = document.createElement("input");
  inputCiudad.type = "text";
  inputCiudad.placeholder = "Escribe un nombre...";
  inputCiudad.classList.add("c-buscador");

  const botonConsultar = document.createElement("button");
  botonConsultar.textContent = "Consultar clima";
  botonConsultar.onclick = async () => {
    const nombre = inputCiudad.value.trim();
    if (!nombre) return;

    const datos = await conexionClima(nombre);
    const resultado = document.getElementById("resultado-clima");
    resultado.innerHTML = "";

    if (datos && datos.name) {
      const icono = datos.weather[0].icon;
      const estado = datos.weather[0].description;
      const temp = datos.main.temp;

      const card = document.createElement("div");
      card.classList.add("c-lista-card");
      card.innerHTML = `
        <p>${datos.name}</p>
        <img src="https://openweathermap.org/img/wn/${icono}@2x.png" alt="${estado}">
        <p>${estado}</p>
        <p>${temp} °C</p>
        <button class="c-agregar-btn">Agregar a lista</button>
      `;

      card.querySelector(".c-agregar-btn").onclick = () => {
        const yaExiste = ciudadesOriginales.some(c => c.toLowerCase() === datos.name.toLowerCase());
        if (!yaExiste) {
          ciudadesOriginales.push(datos.name);
          localStorage.setItem("ciudadesOriginales", JSON.stringify(ciudadesOriginales));
          inputCiudad.value = "";
          resultado.innerHTML = "";
          renderCiudades();
        }
      };

      resultado.appendChild(card);
    } else {
      resultado.innerHTML = `<p>No se encontró clima para "${nombre}". Puedes intentar otro nombre.</p>`;
    }
  };

  const contenedorFormulario = document.createElement("div");
  contenedorFormulario.classList.add("c-formulario-original");
  contenedorFormulario.appendChild(inputCiudad);
  contenedorFormulario.appendChild(botonConsultar);

  const resultado = document.createElement("div");
  resultado.id = "resultado-clima";
  resultado.classList.add("c-contenedor-lista");

  const contenedorLista = document.createElement("div");
  contenedorLista.id = "lista-personalizada";
  contenedorLista.classList.add("c-contenedor-lista");

  root.appendChild(titulo);
  root.appendChild(contenedorFormulario);
  root.appendChild(resultado);
  root.appendChild(contenedorLista);

  const guardadas = JSON.parse(localStorage.getItem("ciudadesOriginales"));
  ciudadesOriginales = Array.isArray(guardadas) ? guardadas : [];

  renderCiudades();
}

async function renderCiudades() {
  const contenedor = document.getElementById("lista-personalizada");
  contenedor.innerHTML = "";

  if (ciudadesOriginales.length === 0) return;

  for (const ciudad of ciudadesOriginales) {
    const clima = await conexionClima(ciudad);
    if (!clima || !clima.name) continue;

    const icono = clima.weather[0].icon;
    const estado = clima.weather[0].description;
    const temp = clima.main.temp;

    const card = document.createElement("div");
    card.classList.add("c-lista-card");
    card.innerHTML = `
      <p>${ciudad}</p>
      <img src="https://openweathermap.org/img/wn/${icono}@2x.png" alt="${estado}">
      <p>${estado}</p>
      <p>${temp} °C</p>
      <button class="c-eliminar-btn">Eliminar</button>
    `;

    card.querySelector(".c-eliminar-btn").onclick = () => {
      ciudadesOriginales = ciudadesOriginales.filter(c => c.toLowerCase() !== ciudad.toLowerCase());
      localStorage.setItem("ciudadesOriginales", JSON.stringify(ciudadesOriginales));
      renderCiudades();
    };

    contenedor.appendChild(card);
  }
}
