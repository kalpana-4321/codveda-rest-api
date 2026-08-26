import { Search, X, User, FolderGit2, Loader2 } from "lucide-react";

export default function SearchBar({
  query,
  setQuery,
  searchType,
  setSearchType,
  isDebouncing,
}) {
  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        {isDebouncing ? (
          <Loader2 className="search-icon animate-spin" />
        ) : (
          <Search className="search-icon" />
        )}
        <input
          type="text"
          className="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            searchType === "user"
              ? "Search GitHub username (e.g. torvalds, gaearon)..."
              : "Search public repositories (e.g. react, tailwindcss)..."
          }
          aria-label="Search GitHub"
        />
        {query && (
          <button
            type="button"
            className="clear-btn"
            onClick={() => setQuery("")}
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <div className="search-type-toggle" role="tablist">
        <button
          type="button"
          className={`toggle-tab ${searchType === "user" ? "active" : ""}`}
          onClick={() => setSearchType("user")}
          role="tab"
          aria-selected={searchType === "user"}
        >
          <User size={15} />
          <span>User Profile</span>
        </button>
        <button
          type="button"
          className={`toggle-tab ${searchType === "repos" ? "active" : ""}`}
          onClick={() => setSearchType("repos")}
          role="tab"
          aria-selected={searchType === "repos"}
        >
          <FolderGit2 size={15} />
          <span>Repositories</span>
        </button>
      </div>
    </div>
  );
}
