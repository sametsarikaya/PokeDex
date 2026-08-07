import type React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchPokemonDetail } from "../api/pokemon";
import useFavoriteStore from "../store/favoriteStore";
import useDetailStore from "../store/detailStore";
import Loading from "./Loading";
import ErrorMessage from "./ErrorMessage";

type PokemonCardProps = {
  name: string;
};

const PokemonCard: React.FC<PokemonCardProps> = ({ name }) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["pokemon-detail", name],
    queryFn: () => fetchPokemonDetail(name),
  });
  const isFavorite = useFavoriteStore((state) =>
    state.favorites.includes(name),
  );
  const toggleFavorite = useFavoriteStore((state) => state.toggleFavorite);
  const openDetail = useDetailStore((state) => state.openDetail);

  const handleFavoriteClick: React.MouseEventHandler<HTMLButtonElement> = (e) => {
    e.stopPropagation();
    toggleFavorite(name);
  };

  if (isLoading) {
    return <Loading />;
  }
  if (isError || !data) {
    return <ErrorMessage />;
  }

  return (
    <div className="pokemon-card" onClick={() => openDetail(name)}>
      <div className="pokemon-art">
        <img
          className="art-normal"
          src={data.sprites.other["official-artwork"].front_default}
          alt={data.name}
        />
        <img
          className="art-shiny"
          src={data.sprites.other["official-artwork"].front_shiny}
          alt={`${data.name} (shiny)`}
        />
      </div>
      <div className="pokemon-card-header">
        <p className="pokemon-name">{data.name}</p>
        <button
          className="favorite-toggle"
          onClick={handleFavoriteClick}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>
      <div className="types">
        {data.types.map((t) => (
          <span key={t.slot} className={`type-badge type-${t.type.name}`}>
            {t.type.name}
          </span>
        ))}
      </div>
    </div>
  );
};

export default PokemonCard;
