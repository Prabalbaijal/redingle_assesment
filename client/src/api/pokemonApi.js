export const searchPokemon = async (params) => {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/api/pokemon/search?${query}`
  );

  if (!res.ok) throw new Error("Search failed");
  return res.json();
};
