import { useState, useEffect, useCallback } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import UserCard from "./components/UserCard";
import RepoCard from "./components/RepoCard";
import SkeletonLoader from "./components/SkeletonLoader";
import ErrorMessage from "./components/ErrorMessage";
import Footer from "./components/Footer";
import { useDebounce } from "./hooks/useDebounce";
import {
  fetchUserProfile,
  fetchUserRepositories,
  searchRepositories,
} from "./services/githubApi";
import { SearchX } from "lucide-react";
import "./styles/explorer.css";

const THEME_KEY = "gitpulse-theme";

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem(THEME_KEY) || "light";
  });

  const [query, setQuery] = useState("torvalds");
  const [searchType, setSearchType] = useState("user"); // "user" | "repos"
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [sortBy, setSortBy] = useState("stars");

  const [userProfile, setUserProfile] = useState(null);
  const [repositories, setRepositories] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const debouncedQuery = useDebounce(query, 450);
  const isDebouncing = query !== debouncedQuery;

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const handleFetchData = useCallback(async () => {
    if (!debouncedQuery.trim()) {
      setUserProfile(null);
      setRepositories([]);
      setError(null);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      if (searchType === "user") {
        const [profileData, reposData] = await Promise.all([
          fetchUserProfile(debouncedQuery),
          fetchUserRepositories(debouncedQuery, sortBy),
        ]);
        setUserProfile(profileData);
        setRepositories(reposData);
      } else {
        setUserProfile(null);
        const repoItems = await searchRepositories(
          debouncedQuery,
          sortBy,
          selectedLanguage
        );
        setRepositories(repoItems);
      }
    } catch (err) {
      setError(err.message || "An unexpected error occurred.");
      setUserProfile(null);
      setRepositories([]);
    } finally {
      setIsLoading(false);
    }
  }, [debouncedQuery, searchType, sortBy, selectedLanguage]);

  useEffect(() => {
    handleFetchData();
  }, [handleFetchData]);

  const filteredRepos =
    searchType === "user" && selectedLanguage
      ? repositories.filter(
          (repo) =>
            repo.language &&
            repo.language.toLowerCase() === selectedLanguage.toLowerCase()
        )
      : repositories;

  return (
    <div className="app">
      <Header theme={theme} toggleTheme={toggleTheme} />

      <main className="main-content">
        <section className="hero-section">
          <p className="eyebrow">Dynamic REST API Integration</p>
          <h1>
            Explore <span className="highlight">GitHub Users</span> &amp;{" "}
            <span className="highlight">Repositories</span>
          </h1>
          <p>
            Real-time data fetched from GitHub REST API with debounced search
            performance, custom filtering, and responsive theme support.
          </p>
        </section>

        <section className="controls-card">
          <SearchBar
            query={query}
            setQuery={setQuery}
            searchType={searchType}
            setSearchType={setSearchType}
            isDebouncing={isDebouncing}
          />
          <FilterBar
            selectedLanguage={selectedLanguage}
            setSelectedLanguage={setSelectedLanguage}
            sortBy={sortBy}
            setSortBy={setSortBy}
            searchType={searchType}
            totalResults={filteredRepos.length}
          />
        </section>

        {isLoading && (
          <div>
            {searchType === "user" && <SkeletonLoader type="user" />}
            <SkeletonLoader type="repos" />
          </div>
        )}

        {!isLoading && error && (
          <ErrorMessage message={error} onRetry={handleFetchData} />
        )}

        {!isLoading && !error && searchType === "user" && userProfile && (
          <>
            <UserCard user={userProfile} />
            <div className="repos-header">
              <h3>Public Repositories ({filteredRepos.length})</h3>
            </div>
          </>
        )}

        {!isLoading && !error && filteredRepos.length > 0 && (
          <div className="repos-grid">
            {filteredRepos.map((repo, idx) => (
              <RepoCard key={repo.id} repo={repo} index={idx} />
            ))}
          </div>
        )}

        {!isLoading && !error && debouncedQuery && filteredRepos.length === 0 && (
          <div className="state-card">
            <SearchX className="state-icon" />
            <h3 className="state-title">No repositories found</h3>
            <p className="state-desc">
              Try adjusting your search query or clearing your language filter.
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
