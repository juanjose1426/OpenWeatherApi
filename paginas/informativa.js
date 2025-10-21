function Informativa() {
  const root = document.getElementById("root");
  root.innerHTML = `
    <section class="c-informativa-ygo">
      <h1 style="margin-bottom: 10px;">🌎 Weather Explorer</h1>
      <p style="font-size: 1.1em; margin-bottom: 20px;">
        Esta aplicación utiliza la API de <strong>OpenWeatherMap</strong> para mostrar el clima actual de distintas ciudades. Puedes buscar ciudades reales o agregar tus propias ciudades personalizadas con clima manual.
      </p>

      <h3>🛠️ Funciones principales:</h3>
      <ul style="list-style: none; padding-left: 0; margin-bottom: 30px;">
        <li>🔍 <strong>Buscar por ciudad:</strong> consulta clima real desde la API</li>
        <li>⭐ <strong>Guardar favoritas:</strong> conserva tus ciudades preferidas</li>
        <li>🎲 <strong>Ver ciudades aleatorias:</strong> explora lugares al azar</li>
        <li>📊 <strong>Detalles completos del clima:</strong> temperatura, estado e ícono</li>
        <li>✏️ <strong>Agregar ciudades manuales:</strong> define clima personalizado</li>
      </ul>

      <h3>🌤 Significado de los íconos del clima:</h3>
      <table style="width:100%; border-collapse: collapse; margin-top: 15px;">
        <thead>
          <tr style="background-color: #f0f0f0;">
            <th style="padding: 8px; text-align: left;">Ícono</th>
            <th style="padding: 8px; text-align: left;">Código</th>
            <th style="padding: 8px; text-align: left;">Descripción</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>☀️</td><td>01d / 01n</td><td>Cielo despejado (día / noche)</td></tr>
          <tr><td>🌤</td><td>02d / 02n</td><td>Pocas nubes</td></tr>
          <tr><td>🌥</td><td>03d / 03n</td><td>Nubes dispersas</td></tr>
          <tr><td>☁️</td><td>04d / 04n</td><td>Nublado</td></tr>
          <tr><td>🌧</td><td>09d / 09n</td><td>Chubascos</td></tr>
          <tr><td>🌦</td><td>10d / 10n</td><td>Lluvia</td></tr>
          <tr><td>⛈</td><td>11d / 11n</td><td>Tormenta eléctrica</td></tr>
          <tr><td>❄️</td><td>13d / 13n</td><td>Nieve</td></tr>
          <tr><td>🌫</td><td>50d / 50n</td><td>Niebla o bruma</td></tr>
        </tbody>
      </table>

      <h3 style="margin-top: 40px;">📍 Ciudades disponibles:</h3>
      <p>Puedes buscar ciudades reales como:</p>
      <ul style="columns: 2; list-style: none; padding-left: 0;">
        <li>🇨🇴 Bogotá</li>
        <li>🇨🇴 Medellín</li>
        <li>🇨🇴 Cali</li>
        <li>🇨🇴 Cartagena</li>
        <li>🇺🇸 New York</li>
        <li>🇬🇧 London</li>
        <li>🇯🇵 Tokyo</li>
        <li>🇫🇷 Paris</li>
        <li>🇧🇷 São Paulo</li>
        <li>🇲🇽 Ciudad de México</li>
      </ul>
    </section>
  `;
}
