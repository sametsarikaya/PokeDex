import { useQuery } from "@tanstack/react-query";
import { fetchPokemonDetail } from "../api/pokemon";
import Loading from "./Loading";
import ErrorMessage from "./ErrorMessage";

type PokemonCardProps = {
  name: string;
};

export default function PokemonCard({ name }: PokemonCardProps) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["pokemon-detail", name],
    queryFn: () => fetchPokemonDetail(name),
  });

  if (isLoading) {
    return <Loading />;
  }
  if (isError || !data) {
    return <ErrorMessage />;
  }

  return (
    <div className="pokemon-card">
      <img
        src={data.sprites.other["official-artwork"].front_default}
        alt={data.name}
      />
      <h2>{data.name}</h2>
      <div className="types">
        {data.types.map((t) => (
          <span key={t.slot} className={`type-badge type-${t.type.name}`}>
            {t.type.name}
          </span>
        ))}
      </div>
    </div>
  );
}
