import useFilterStore from "../store/filterStore";

export default function Search() {
  const { search, setSearch } = useFilterStore();

  return (
    <input
      className="search-input"
      type="text"
      placeholder="Search Pokémon"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}
