const API_URL = "https://www.freetogame.com/api/games";

export const obtenerJuegos = async () => {
  const respuesta = await fetch(API_URL);

  if (!respuesta.ok) {
    throw new Error("Error al obtener los videojuegos");
  }

  return await respuesta.json();
};