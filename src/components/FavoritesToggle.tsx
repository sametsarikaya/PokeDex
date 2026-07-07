import useFilterStore from "../store/filterStore";

export default function FavoritesToggle() {
  const { favoritesOnly, setFavoritesOnly } = useFilterStore();

  return (
    <button
      className={favoritesOnly ? "favorites-toggle active" : "favorites-toggle"}
      onClick={() => setFavoritesOnly(!favoritesOnly)}
      aria-pressed={favoritesOnly}
    >
      {favoritesOnly ? "★" : "☆"} Favorites only
    </button>
  );
}
