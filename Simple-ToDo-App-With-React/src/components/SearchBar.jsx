import { FaSearch } from "react-icons/fa";

const SearchBar = ({
  search,
  setSearch
}) => {
  return (
    <div className="searchBox">
      <FaSearch />

      <input
        type="text"
        placeholder="Search Tasks..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />
    </div>
  );
};

export default SearchBar;