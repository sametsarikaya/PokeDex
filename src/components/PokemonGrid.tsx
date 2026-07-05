import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchPokemonList } from "../api/pokemon";
import { PokemonCard } from "./PokemonCard";

const PAGE_SIZE = 20;

export function PokemonGrid() {
  const [offset, setOffset] = useState(0);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["pokemon-list", offset],
    queryFn: () => fetchPokemonList(offset, PAGE_SIZE),
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error occurred</p>;

  return (
    <div>
      <div className="pokemon-grid">
        {data.results.map((item) => (
          <PokemonCard key={item.name} name={item.name} />
        ))}
      </div>

      <div className="pagination">
        <button
          onClick={() => setOffset(offset - PAGE_SIZE)}
          disabled={offset <= 0}
        >
          Önceki
        </button>
        <button
          onClick={() => setOffset(offset + PAGE_SIZE)}
          disabled={data.next === null}
        >
          Sonraki
        </button>
      </div>
    </div>
  );
}
