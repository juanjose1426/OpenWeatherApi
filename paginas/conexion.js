let vistaAnterior = "Home";
let climaDatos = [];
const API_KEY = "75e81b4aeeac981c3666fffbb172dc74";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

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


async function conexionClima(ciudad = "Bogotá") {
  const url = `${BASE_URL}?q=${ciudad}&appid=${API_KEY}&units=metric&lang=es`;
  try {
    const res = await fetch(url);
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error al conectar con OpenWeatherMap:", error);
    return null;
  }
}

async function General() {
  const ciudadesIniciales = [
    "Bogotá", "Medellín", "Cali", "Cartagena", "Barranquilla", "Pereira", "Manizales", "Santa Marta",
    "Bucaramanga", "Villavicencio", "Ibagué", "Neiva",
    "Lima", "Quito", "Buenos Aires", "Montevideo", "Santiago", "Ciudad de México", "Caracas", "La Paz", "Asunción", "San José",
    "New York", "Los Angeles", "Chicago", "Houston", "Miami", "San Francisco", "Seattle", "Boston", "Atlanta", "Denver",
    "London", "Paris", "Berlin", "Madrid", "Rome", "Amsterdam", "Vienna", "Prague", "Lisbon", "Barcelona",
    "Tokyo", "Seoul", "Beijing", "Bangkok", "Singapore", "Jakarta", "Manila", "New Delhi", "Dubai", "Istanbul"
  ];

  climaDatos = [];

  for (const ciudad of ciudadesIniciales) {
    const datos = await conexionClima(ciudad);
    if (datos && datos.name) climaDatos.push(datos);
  }

  Home();
}
