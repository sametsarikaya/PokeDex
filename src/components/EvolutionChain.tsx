import type React from "react";
import { useQuery, useQueries } from "@tanstack/react-query";
import {
  fetchPokemonSpecies,
  fetchEvolutionChain,
  fetchPokemonDetail,
} from "../api/pokemon";
import useDetailStore from "../store/detailStore";
import type { EvolutionChainLink } from "../types/pokemon";
import Loading from "./Loading";

type EvolutionChainProps = {
  currentName: string;
};

function flattenToStages(link: EvolutionChainLink): string[][] {
  const stages: string[][] = [];
  let level: EvolutionChainLink[] = [link];
  while (level.length > 0) {
    stages.push(level.map((entry) => entry.species.name));
    level = level.flatMap((entry) => entry.evolves_to);
  }
  return stages;
}

const EvolutionChain: React.FC<EvolutionChainProps> = ({ currentName }) => {
  const openDetail = useDetailStore((state) => state.openDetail);

  const { data: species, isLoading: isSpeciesLoading } = useQuery({
    queryKey: ["pokemon-species", currentName],
    queryFn: () => fetchPokemonSpecies(currentName),
  });

  const { data: chain, isLoading: isChainLoading } = useQuery({
    queryKey: ["evolution-chain", species?.evolution_chain.url],
    queryFn: () => fetchEvolutionChain(species!.evolution_chain.url),
    enabled: !!species,
  });

  const stages = chain ? flattenToStages(chain.chain) : [];
  const allNames = stages.flat();

  const spriteQueries = useQueries({
    queries: allNames.map((name) => ({
      queryKey: ["pokemon-detail", name],
      queryFn: () => fetchPokemonDetail(name),
    })),
  });
  const spriteByName = new Map(
    allNames.map((name, i) => [name, spriteQueries[i].data]),
  );

  if (isSpeciesLoading || isChainLoading) {
    return <Loading />;
  }
  if (stages.length === 0) {
    return null;
  }

  return (
    <div className="evolution-chain">
      {stages.map((stage, stageIndex) => (
        <div key={stage.join(",")} className="evolution-stage-group">
          {stageIndex > 0 && <span className="evolution-arrow">→</span>}
          <div className="evolution-stage">
            {stage.map((name) => {
              const sprite = spriteByName.get(name);
              return (
                <button
                  key={name}
                  type="button"
                  className={
                    name === currentName
                      ? "evolution-node active"
                      : "evolution-node"
                  }
                  onClick={() => openDetail(name)}
                  disabled={name === currentName}
                >
                  {sprite && (
                    <img src={sprite.sprites.front_default} alt={name} />
                  )}
                  <span>{name}</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default EvolutionChain;
