import { Filter, ArrowUpDown } from "lucide-react";

const LANGUAGES = [
  "All Languages",
  "JavaScript",
  "TypeScript",
  "Python",
  "HTML",
  "CSS",
  "Java",
  "C++",
  "Go",
  "Rust",
  "PHP",
  "Ruby",
];

const SORT_OPTIONS = [
  { label: "Most Stars", value: "stars" },
  { label: "Recently Updated", value: "updated" },
  { label: "Most Forks", value: "forks" },
];

export default function FilterBar({
  selectedLanguage,
  setSelectedLanguage,
  sortBy,
  setSortBy,
  searchType,
  totalResults,
}) {
  return (
    <div className="filters-bar">
      <div className="filter-group">
        {searchType === "repos" && (
          <div className="filter-item">
            <label className="filter-label">
              <Filter size={14} />
              <span>Language:</span>
            </label>
            <select
              className="filter-select"
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
            >
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang === "All Languages" ? "" : lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="filter-item">
          <label className="filter-label">
            <ArrowUpDown size={14} />
            <span>Sort By:</span>
          </label>
          <select
            className="filter-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="status-indicator">
        <span className="pulse-dot" />
        <span>
          {typeof totalResults === "number"
            ? `${totalResults} result${totalResults === 1 ? "" : "s"} found`
            : "Connected to GitHub REST API"}
        </span>
      </div>
    </div>
  );
}
