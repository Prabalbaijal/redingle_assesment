export default function PokemonCard({ p }) {
  return (
    <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition">
      <h2 className="text-lg font-semibold capitalize">{p.name}</h2>

      <p className="text-sm text-gray-600">
        Types: {p.types.join(", ")}
      </p>

      <div className="mt-2 text-sm">
        <p>HP: {p.stats.hp}</p>
        <p>Attack: {p.stats.attack}</p>
        <p>Defense: {p.stats.defense}</p>
        <p>Speed: {p.stats.speed}</p>
      </div>
    </div>
  );
}
