export default function SearchBar({
  q,
  setQ,
  type,
  setType,
  minAttack,
  setMinAttack
}) {
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      <input
        className="border px-3 py-2 rounded w-48"
        placeholder="Search name"
        value={q}
        onChange={e => setQ(e.target.value)}
      />

      <input
        className="border px-3 py-2 rounded w-40"
        placeholder="Type (fire)"
        value={type}
        onChange={e => setType(e.target.value)}
      />

      <input
        className="border px-3 py-2 rounded w-40"
        placeholder="Min Attack"
        type="number"
        value={minAttack}
        onChange={e => setMinAttack(e.target.value)}
      />
    </div>
  );
}
