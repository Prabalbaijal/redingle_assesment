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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <h1 className="text-4xl font-extrabold mb-8 tracking-tight bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
          Pokédex Search
        </h1>

        <SearchBar
          q={q}
          setQ={setQ}
          type={type}
          setType={setType}
          minAttack={minAttack}
          setMinAttack={setMinAttack}
        />

        {loading && (
          <p className="mt-6 text-cyan-300 animate-pulse">
            Searching Pokémon...
          </p>
        )}

        {!loading && data.length === 0 && (
          <p className="mt-6 text-slate-400">
            No Pokémon found
          </p>
        )}

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {data.map(p => (
            <PokemonCard key={p.pokemonId} p={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
