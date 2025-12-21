import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import PokemonCard from "../components/PokemonCard";
import { searchPokemon } from "../api/pokemonApi";
import { useDebounce } from "../hooks/useDebounce";

export default function Home() {
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [minAttack, setMinAttack] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const dq = useDebounce(q);
  const dType = useDebounce(type);
  const dMinAttack = useDebounce(minAttack);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await searchPokemon({
          q: dq,
          type: dType,
          minAttack: dMinAttack
        });
        setData(res);
      } catch {
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [dq, dType, dMinAttack]);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Pokédex 🔍</h1>

      <SearchBar
        q={q}
        setQ={setQ}
        type={type}
        setType={setType}
        minAttack={minAttack}
        setMinAttack={setMinAttack}
      />

      {loading && <p>Loading...</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {data.map(p => (
          <PokemonCard key={p.pokemonId} p={p} />
        ))}
      </div>
    </div>
  );
}
