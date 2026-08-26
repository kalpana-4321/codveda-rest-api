import { Star, GitFork, ExternalLink, BookMarked } from "lucide-react";
import { motion } from "framer-motion";

const LANG_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Java: "#b07219",
  "C++": "#f34b7d",
  Go: "#00ADD8",
  Rust: "#dea584",
  PHP: "#4F5D95",
  Ruby: "#701516",
  Vue: "#41b883",
  React: "#61dafb",
};

export default function RepoCard({ repo, index }) {
  const langColor = LANG_COLORS[repo.language] || "#8b949e";
  const updatedDate = new Date(repo.updated_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <motion.article
      className="repo-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.04, 0.4) }}
    >
      <div>
        <div className="repo-header">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="repo-title"
          >
            <BookMarked size={16} />
            <span>{repo.name}</span>
          </a>
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${repo.name} on GitHub`}
            style={{ color: "var(--ink-soft)" }}
          >
            <ExternalLink size={15} />
          </a>
        </div>

        <p className="repo-description">
          {repo.description || "No description provided."}
        </p>

        {repo.topics && repo.topics.length > 0 && (
          <div className="repo-topics">
            {repo.topics.slice(0, 4).map((topic) => (
              <span key={topic} className="topic-badge">
                #{topic}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="repo-footer">
        <div className="repo-meta">
          {repo.language && (
            <span className="icon-stat">
              <span
                className="lang-dot"
                style={{ backgroundColor: langColor }}
              />
              <span>{repo.language}</span>
            </span>
          )}

          <span className="icon-stat">
            <Star size={14} style={{ color: "#eab308" }} />
            <span>{repo.stargazers_count.toLocaleString()}</span>
          </span>

          <span className="icon-stat">
            <GitFork size={14} />
            <span>{repo.forks_count.toLocaleString()}</span>
          </span>
        </div>

        <span>{updatedDate}</span>
      </div>
    </motion.article>
  );
}
