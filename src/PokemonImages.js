export async function getPokemons() {
  const response = await fetch(
    "https://pokeapi.co/api/v2/pokemon/?limit=12&offset=0",
  );
  if (!response.ok) {
    throw new Error("HTTP error:" + response.status);
  }
  const json = await response.json();
  const pokemons = await Promise.all(
    json.results.map(async (element) => {
      const response = await fetch(element.url);
      if (!response.ok) {
        throw new Error("HTTP error:" + response.status);
      }
      const pokemon = await response.json();
      return {
        id: pokemon.order,
        name: pokemon.name,
        url: pokemon.sprites.other.dream_world.front_default,
      };
    }),
  );
  return pokemons;
}
