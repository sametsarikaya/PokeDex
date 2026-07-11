import { useEffect, useMemo, useState, type ChangeEvent } from "react";
import type React from "react";
import debounce from "lodash/debounce";
import useFilterStore from "../store/filterStore";

const DEBOUNCE_MS = 300;

const Search: React.FC = () => {
  const { search, setSearch } = useFilterStore();
  const [inputValue, setInputValue] = useState(search);

  const debouncedSetSearch = useMemo(
    () => debounce(setSearch, DEBOUNCE_MS),
    [setSearch],
  );

  useEffect(() => () => debouncedSetSearch.cancel(), [debouncedSetSearch]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    debouncedSetSearch(e.target.value);
  };

  return (
    <input
      className="search-input"
      type="text"
      placeholder="Search Pokémon"
      value={inputValue}
      onChange={handleChange}
    />
  );
};

export default Search;
