export default function PokemonCard({ p }) {
  return (
    <div
      className="group relative p-5 rounded-2xl bg-white/10 backdrop-blur-lg
      border border-white/20 shadow-lg transition-all duration-300
      hover:-translate-y-2 hover:shadow-cyan-500/30"
    >
      <h2 className="text-xl font-bold capitalize mb-2
        bg-gradient-to-r from-cyan-300 to-violet-300
        bg-clip-text text-transparent">
        {p.name}
      </h2>

      <p className="text-sm text-slate-300 mb-3">
        #{p.pokemonId}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {p.types.map(t => (
          <span
            key={t}
            className="px-3 py-1 rounded-full text-xs
            bg-cyan-400/20 text-cyan-200 border border-cyan-400/30"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="space-y-1 text-sm text-slate-200">
        <p>⚔ Attack: <span className="text-cyan-300">{p.stats.attack}</span></p>
        <p>🛡 Defense: <span className="text-violet-300">{p.stats.defense}</span></p>
        <p>⚡ Speed: <span className="text-pink-300">{p.stats.speed}</span></p>
      </div>

      <div className="absolute inset-0 rounded-2xl opacity-0
        group-hover:opacity-100 transition
        bg-gradient-to-br from-cyan-400/10 to-violet-400/10 pointer-events-none" />
    </div>
  );
}
