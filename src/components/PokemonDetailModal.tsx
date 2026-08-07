import { useEffect, useState } from "react";
import type React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchPokemonDetail } from "../api/pokemon";
import useDetailStore from "../store/detailStore";
import EvolutionChain from "./EvolutionChain";
import Loading from "./Loading";
import ErrorMessage from "./ErrorMessage";
import type { PokemonDetail } from "../types/pokemon";

const STAT_LABELS: Record<string, string> = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  "special-attack": "Sp. Atk",
  "special-defense": "Sp. Def",
  speed: "Speed",
};

const MAX_STAT = 255;

type DetailBodyProps = {
  data: PokemonDetail;
};

const DetailBody: React.FC<DetailBodyProps> = ({ data }) => {
  const [showShiny, setShowShiny] = useState(false);
  const artwork = data.sprites.other["official-artwork"];
  const artworkSrc = showShiny ? artwork.front_shiny : artwork.front_default;

  return (
    <>
      <div className="detail-header">
        <img className="detail-artwork" src={artworkSrc} alt={data.name} />
        <button
          type="button"
          className="shiny-toggle"
          onClick={() => setShowShiny((prev) => !prev)}
        >
          {showShiny ? "Show normal" : "Show shiny"}
        </button>
        <h2 className="detail-name">{data.name}</h2>
        <div className="types">
          {data.types.map((t) => (
            <span key={t.slot} className={`type-badge type-${t.type.name}`}>
              {t.type.name}
            </span>
          ))}
        </div>
      </div>

      <div className="detail-meta">
        <span>Height: {(data.height / 10).toFixed(1)} m</span>
        <span>Weight: {(data.weight / 10).toFixed(1)} kg</span>
      </div>

      <div className="detail-abilities">
        {data.abilities.map((a) => (
          <span key={a.slot} className="ability-badge">
            {a.ability.name}
            {a.is_hidden && " (hidden)"}
          </span>
        ))}
      </div>

      <div className="detail-stats">
        {data.stats.map((s) => (
          <div key={s.stat.name} className="stat-row">
            <span className="stat-label">
              {STAT_LABELS[s.stat.name] ?? s.stat.name}
            </span>
            <div className="stat-bar">
              <div
                className="stat-bar-fill"
                style={{ width: `${(s.base_stat / MAX_STAT) * 100}%` }}
              />
            </div>
            <span className="stat-value">{s.base_stat}</span>
          </div>
        ))}
      </div>

      <EvolutionChain currentName={data.name} />
    </>
  );
};

const PokemonDetailModal: React.FC = () => {
  const selectedPokemon = useDetailStore((state) => state.selectedPokemon);
  const closeDetail = useDetailStore((state) => state.closeDetail);

  useEffect(() => {
    if (!selectedPokemon) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDetail();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPokemon, closeDetail]);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["pokemon-detail", selectedPokemon],
    queryFn: () => fetchPokemonDetail(selectedPokemon!),
    enabled: !!selectedPokemon,
  });

  if (!selectedPokemon) {
    return null;
  }

  return (
    <div className="modal-overlay" onClick={closeDetail}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={closeDetail}
          aria-label="Close"
        >
          ×
        </button>

        {isLoading && <Loading />}
        {isError && <ErrorMessage />}
        {data && <DetailBody key={data.name} data={data} />}
      </div>
    </div>
  );
};

export default PokemonDetailModal;
