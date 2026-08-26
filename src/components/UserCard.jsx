import {
  MapPin,
  Building,
  Link as LinkIcon,
  ExternalLink,
  Users,
  FolderGit2,
  Calendar,
} from "lucide-react";
import { motion } from "framer-motion";

export default function UserCard({ user }) {
  if (!user) return null;

  const joinedDate = new Date(user.created_at).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  return (
    <motion.div
      className="user-card"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="user-avatar-wrapper">
        <img
          src={user.avatar_url}
          alt={user.name || user.login}
          className="user-avatar"
        />
      </div>

      <div className="user-details">
        <div className="user-header">
          <div className="user-title">
            <h2>{user.name || user.login}</h2>
            <a
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="user-username"
            >
              @{user.login}
            </a>
          </div>

          <a
            href={user.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="retry-btn"
            style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
          >
            <span>View GitHub</span>
            <ExternalLink size={14} />
          </a>
        </div>

        {user.bio && <p className="user-bio">{user.bio}</p>}

        <div className="user-stats">
          <div className="stat-item">
            <span className="stat-label">Repositories</span>
            <span className="stat-number">{user.public_repos}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Followers</span>
            <span className="stat-number">{user.followers}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Following</span>
            <span className="stat-number">{user.following}</span>
          </div>
        </div>

        <div className="user-meta-grid">
          {user.location && (
            <div className="meta-item">
              <MapPin className="meta-icon" />
              <span>{user.location}</span>
            </div>
          )}
          {user.company && (
            <div className="meta-item">
              <Building className="meta-icon" />
              <span>{user.company}</span>
            </div>
          )}
          {user.blog && (
            <div className="meta-item">
              <LinkIcon className="meta-icon" />
              <a
                href={user.blog.startsWith("http") ? user.blog : `https://${user.blog}`}
                target="_blank"
                rel="noopener noreferrer"
                className="meta-link"
              >
                {user.blog.replace(/^https?:\/\//, "")}
              </a>
            </div>
          )}
          <div className="meta-item">
            <Calendar className="meta-icon" />
            <span>Joined {joinedDate}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
