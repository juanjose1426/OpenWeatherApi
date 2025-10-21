function buscadorfuncion(textoBusqueda) {
  const busqueda = textoBusqueda.toLowerCase();
  const estadoFiltro = document.getElementById("filtro-estado").value;

  const filtrados = climaDatos.filter(c => {
    const nombre = c.name.toLowerCase();
    const estadoActual = c.weather[0].main.toLowerCase();

    const coincideBusqueda = textoBusqueda.length < 2 || nombre.includes(busqueda);
    const coincideEstado = !estadoFiltro || estadoActual.includes(estadoFiltro);

    return coincideBusqueda && coincideEstado;
  });

  document.getElementById("la-lista").innerHTML = generarLista(filtrados);
}

function generarLista(arrayClima) {
  let listaHTML = "";
  for (const clima of arrayClima) {
    const ciudad = clima.name;
    const temp = clima.main.temp;
    const estado = clima.weather[0].description;
    const icono = clima.weather[0].icon;

    listaHTML += `
      <div class="c-lista-card" onclick="vistaAnterior='Home'; Detalle('${ciudad}')">
        <p>${ciudad}</p>
        <img src="https://openweathermap.org/img/wn/${icono}@2x.png" alt="${estado}">
        <p>${estado}</p>
        <p>${temp} °C</p>
      </div>`;
  }
  return listaHTML;
}

function Home() {
  const root = document.getElementById("root");
  root.innerHTML = "";

  const buscador = document.createElement("input");
  buscador.classList.add("c-buscador");
  buscador.type = "text";
  buscador.placeholder = "Buscar clima por ciudad...";
  buscador.addEventListener("input", () => {
    buscadorfuncion(buscador.value);
  });

  const filtroEstado = document.createElement("select");
  filtroEstado.id = "filtro-estado";
  filtroEstado.classList.add("c-filtro-select");
  filtroEstado.innerHTML = `
    <option value="">Todos los estados</option>
    <option value="clear">Despejado</option>
    <option value="clouds">Nublado</option>
    <option value="rain">Lluvia</option>
    <option value="snow">Nieve</option>
  `;
  filtroEstado.addEventListener("change", () => {
    buscadorfuncion(buscador.value);
  });

  const contenedorLista = document.createElement("div");
  contenedorLista.classList.add("c-contenedor-lista");
  contenedorLista.id = "la-lista";
  contenedorLista.innerHTML = generarLista(climaDatos);

  
  const barraSuperior = document.createElement("div");
  barraSuperior.classList.add("c-barra-superior");
  barraSuperior.appendChild(buscador);
  barraSuperior.appendChild(filtroEstado);
  root.appendChild(barraSuperior);

  root.appendChild(buscador);
  root.appendChild(filtroEstado);
  root.appendChild(contenedorLista);
}
