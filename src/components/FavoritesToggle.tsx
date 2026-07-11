import type React from "react";
import useFilterStore from "../store/filterStore";

const FavoritesToggle: React.FC = () => {
  const { favoritesOnly, setFavoritesOnly } = useFilterStore();

  const handleToggle = () => setFavoritesOnly(!favoritesOnly);

  return (
    <button
      className={favoritesOnly ? "favorites-toggle active" : "favorites-toggle"}
      onClick={handleToggle}
      aria-pressed={favoritesOnly}
    >
      {favoritesOnly ? "★" : "☆"} Favorites only
    </button>
  );
};

export default FavoritesToggle;
