import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchAllPokemonNames } from "../api/pokemon";
import { useFilterStore } from "../store/filterStore";
import PokemonCard from "./PokemonCard";
import Pagination from "./Pagination";
import Loading from "./Loading";
import ErrorMessage from "./ErrorMessage";

const PAGE_SIZE = 20;

export default function PokemonGrid() {
  const [offset, setOffset] = useState(0);
  const { search } = useFilterStore();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["pokemon-all-names"],
    queryFn: fetchAllPokemonNames,
  });

  useEffect(() => {
    setOffset(0);
  }, [search]);

  if (isLoading) {
    return <Loading />;
  }
  if (isError || !data) {
    return <ErrorMessage />;
  }

  const filtered = search
    ? data.filter((item) => item.name.includes(search.toLowerCase()))
    : data;
  const page = filtered.slice(offset, offset + PAGE_SIZE);

  return (
    <div>
      <div className="pokemon-grid">
        {page.map((item) => (
          <PokemonCard key={item.name} name={item.name} />
        ))}
      </div>

      <Pagination
        offset={offset}
        pageSize={PAGE_SIZE}
        hasNext={offset + PAGE_SIZE < filtered.length}
        onOffsetChange={setOffset}
      />
    </div>
  );
}
