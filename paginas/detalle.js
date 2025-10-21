async function Detalle(ciudad) {
  const root = document.getElementById("root");
  root.innerHTML = "";

  const clima = await conexionClima(ciudad);
  if (!clima || !clima.name) {
    root.innerHTML = `<p>No se encontró información para ${ciudad}</p>`;
    return;
  }

  const icono = clima.weather[0].icon;
  const estado = clima.weather[0].description;
  const temp = clima.main.temp;
  const humedad = clima.main.humidity;
  const viento = clima.wind.speed;

  const favoritos = JSON.parse(localStorage.getItem("favoritosClima")) || [];
  const esFavorito = favoritos.includes(ciudad);
  const textoBoton = esFavorito ? "❌ Quitar de favoritos" : "⭐ Agregar a favoritos";

  const detalleHTML = `
    <section class="c-detalle-ygo">
      <button class="c-volver-btn" onclick="${vistaAnterior}()">← Volver</button>
      <h2>${ciudad}</h2>
      <img src="https://openweathermap.org/img/wn/${icono}@4x.png" alt="${estado}">
      <div class="c-detalles-info">
        <p><strong>Estado:</strong> ${estado}</p>
        <p><strong>Temperatura:</strong> ${temp} °C</p>
        <p><strong>Humedad:</strong> ${humedad}%</p>
        <p><strong>Viento:</strong> ${viento} m/s</p>
      </div>
      ${vistaAnterior !== "Original" ? `
        <button class="c-agregar-btn" onclick="toggleFavorito('${ciudad}'); Detalle('${ciudad}')">
          ${textoBoton}
        </button>
      ` : ""}
    </section>
  `;

  root.innerHTML = detalleHTML;
}
