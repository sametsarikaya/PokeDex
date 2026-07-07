import { useFilterStore } from "../store/filterStore";

const POKEMON_TYPES = [
  "normal",
  "fire",
  "water",
  "electric",
  "grass",
  "ice",
  "fighting",
  "poison",
  "ground",
  "flying",
  "psychic",
  "bug",
  "rock",
  "ghost",
  "dragon",
  "dark",
  "steel",
  "fairy",
];

export default function SearchAndFilter() {
  const { search, setSearch, selectedTypes, setSelectedTypes } =
    useFilterStore();

  function handleTypeClick(type: string) {
    if (selectedTypes.includes(type)) {
      setSelectedTypes(selectedTypes.filter((t) => t !== type));
    } else {
      setSelectedTypes([...selectedTypes, type]);
    }
  }

  return (
    <div>
      <input
        className="search-input"
        type="text"
        placeholder="Search Pokémon"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="type-filters">
        {POKEMON_TYPES.map((type) => (
          <button
            key={type}
            onClick={() => handleTypeClick(type)}
            className={
              selectedTypes.includes(type)
                ? `type-badge type-${type} active`
                : `type-badge type-${type}`
            }
          >
            {type}
          </button>
        ))}
      </div>
    </div>
  );
}
