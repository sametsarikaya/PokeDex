import type React from "react";
import useFilterStore from "../store/filterStore";
import { POKEMON_TYPES } from "../constants/pokemon";

const TypeFilter: React.FC = () => {
  const { selectedTypes, setSelectedTypes } = useFilterStore();

  const handleTypeClick = (type: string) => {
    if (selectedTypes.includes(type)) {
      setSelectedTypes(selectedTypes.filter((t) => t !== type));
    } else {
      setSelectedTypes([...selectedTypes, type]);
    }
  };

  return (
    <div className="type-filters">
      {POKEMON_TYPES.map((type) => (
        <button
          key={type}
          onClick={() => handleTypeClick(type)}
          className={
            selectedTypes.includes(type)
              ? `type-badge type-${type} active`
              : `type-badge type-${type}`
          }
        >
          {type}
        </button>
      ))}
    </div>
  );
};

export default TypeFilter;
