import { useEffect, useState } from "react";
import { useQueries, useQuery } from "@tanstack/react-query";
import { fetchAllPokemonNames, fetchPokemonNamesByType } from "../api/pokemon";
import useFilterStore from "../store/filterStore";
import useFavoriteStore from "../store/favoriteStore";
import PokemonCard from "./PokemonCard";
import Pagination from "./Pagination";
import Loading from "./Loading";
import ErrorMessage from "./ErrorMessage";

const PAGE_SIZE = 20;

export default function PokemonGrid() {
  const [offset, setOffset] = useState(0);
  const { search, selectedTypes, favoritesOnly } = useFilterStore();
  const favorites = useFavoriteStore((state) => state.favorites);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["pokemon-all-names"],
    queryFn: fetchAllPokemonNames,
  });

  const typeQueries = useQueries({
    queries: selectedTypes.map((type) => ({
      queryKey: ["pokemon-by-type", type],
      queryFn: () => fetchPokemonNamesByType(type),
    })),
  });
  const isTypeFilterLoading = typeQueries.some((q) => q.isLoading);

  useEffect(() => {
    setOffset(0);
  }, [search, selectedTypes, favoritesOnly]);

  if (isLoading || isTypeFilterLoading) {
    return <Loading />;
  }
  if (isError || !data) {
    return <ErrorMessage />;
  }

  let filtered = search
    ? data.filter((item) => item.name.includes(search.toLowerCase()))
    : data;

  if (selectedTypes.length > 0) {
    const typeNameLists = typeQueries.map((query) => query.data ?? []);
    filtered = filtered.filter((item) =>
      typeNameLists.every((names) => names.includes(item.name)),
    );
  }

  if (favoritesOnly) {
    filtered = filtered.filter((item) => favorites.includes(item.name));
  }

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
