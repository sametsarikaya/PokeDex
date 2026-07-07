import { useQuery } from "@tanstack/react-query";
import { fetchPokemonDetail } from "../api/pokemon";

type PokemonCardProps = {
  name: string;
};

export default function PokemonCard({ name }: PokemonCardProps) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["pokemon-detail", name],
    queryFn: () => fetchPokemonDetail(name),
  });

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error occurred</div>;
  return (
    <div className="pokemon-card">
      <img
        src={data?.sprites.other["official-artwork"].front_default}
        alt={data?.name}
      />
      <h2>{data?.name}</h2>
      <div className="types">
        {data?.types.map((t) => (
          <span key={t.slot} className={`type-badge type-${t.type.name}`}>
            {t.type.name}
          </span>
        ))}
      </div>
    </div>
  );
}
