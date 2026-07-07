import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchPokemonList } from "../api/pokemon";
import PokemonCard from "./PokemonCard";
import Pagination from "./Pagination";

const PAGE_SIZE = 20;

export default function PokemonGrid() {
  const [offset, setOffset] = useState(0);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["pokemon-list", offset],
    queryFn: () => fetchPokemonList(offset, PAGE_SIZE),
    initialData: { count: 0, next: null, previous: null, results: [] },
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

      <Pagination
        offset={offset}
        pageSize={PAGE_SIZE}
        hasNext={data.next !== null}
        onOffsetChange={setOffset}
      />
    </div>
  );
}
