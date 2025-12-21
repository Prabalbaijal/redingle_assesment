export default function SearchBar({
  q,
  setQ,
  type,
  setType,
  minAttack,
  setMinAttack
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 rounded-2xl 
      bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl">

      <input
        value={q}
        onChange={e => setQ(e.target.value)}
        placeholder="Search Pokémon..."
        className="px-4 py-3 rounded-xl bg-black/30 text-white
        border border-white/20 focus:outline-none focus:ring-2
        focus:ring-cyan-400 transition"
      />

      <input
        value={type}
        onChange={e => setType(e.target.value)}
        placeholder="Type (fire, water...)"
        className="px-4 py-3 rounded-xl bg-black/30 text-white
        border border-white/20 focus:outline-none focus:ring-2
        focus:ring-violet-400 transition"
      />

      <input
        value={minAttack}
        onChange={e => setMinAttack(e.target.value)}
        placeholder="Min Attack"
        type="number"
        className="px-4 py-3 rounded-xl bg-black/30 text-white
        border border-white/20 focus:outline-none focus:ring-2
        focus:ring-pink-400 transition"
      />
    </div>
  );
}
