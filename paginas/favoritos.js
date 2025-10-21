function toggleFavorito(ciudad) {
  let favoritos = JSON.parse(localStorage.getItem("favoritosClima")) || [];
  const existe = favoritos.includes(ciudad);

  if (existe) {
    favoritos = favoritos.filter(c => c !== ciudad);
  } else {
    favoritos.push(ciudad);
  }

  localStorage.setItem("favoritosClima", JSON.stringify(favoritos));
}

function generarLista(datos) {
  let listaHTML = "";
  for (const clima of datos) {
    const ciudad = clima.name;
    const icono = clima.weather[0].icon;
    const estado = clima.weather[0].description;
    const temp = clima.main.temp;

    listaHTML += `
      <div class="c-lista-card" onclick="vistaAnterior='Favoritos'; Detalle('${ciudad}')">
        <p>${ciudad}</p>
        <img src="https://openweathermap.org/img/wn/${icono}@2x.png" alt="${estado}">
        <p>${estado}</p>
        <p>${temp} °C</p>
      </div>
    `;
  }
  return listaHTML;
}

async function Favoritos() {
  const root = document.getElementById("root");
  root.innerHTML = "";

  const favoritos = JSON.parse(localStorage.getItem("favoritosClima")) || [];
  if (favoritos.length === 0) {
    root.innerHTML = "<p>No tienes ciudades favoritas aún.</p>";
    return;
  }

  const datosFavoritos = [];
  for (const ciudad of favoritos) {
    const datos = await conexionClima(ciudad);
    if (datos && datos.name) datosFavoritos.push(datos);
  }

  root.innerHTML = generarLista(datosFavoritos);
}

