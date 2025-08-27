import "./SearchBar.css";
export default function SearchBar({ search, setSearch }) {
  return (
    <div className="search-bar">
    <input
      type="text"
      placeholder="Search plants..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
    </div>
  );
}