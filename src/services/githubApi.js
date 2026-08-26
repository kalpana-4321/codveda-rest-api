const BASE_URL = "https://api.github.com";

const cacheMap = new Map();

function getHeaders() {
  const token = import.meta.env.VITE_GITHUB_TOKEN;
  if (token && token !== "your_github_token_here") {
    return { Authorization: `Bearer ${token}` };
  }
  return {};
}

const DEMO_USERS = {
  torvalds: {
    login: "torvalds",
    name: "Linus Torvalds",
    avatar_url: "https://avatars.githubusercontent.com/u/1024025?v=4",
    html_url: "https://github.com/torvalds",
    bio: "Creator of Linux and Git.",
    public_repos: 7,
    followers: 245000,
    following: 0,
    location: "Portland, OR",
    company: "Linux Foundation",
    created_at: "2011-09-03T00:00:00Z",
  },
  gaearon: {
    login: "gaearon",
    name: "Dan Abramov",
    avatar_url: "https://avatars.githubusercontent.com/u/810438?v=4",
    html_url: "https://github.com/gaearon",
    bio: "Co-author of Redux and Create React App. Building bluesky.",
    public_repos: 260,
    followers: 89000,
    following: 172,
    location: "London, UK",
    created_at: "2011-05-25T00:00:00Z",
  },
};

const DEMO_REPOS = [
  {
    id: 10270250,
    name: "react",
    html_url: "https://github.com/facebook/react",
    description: "The library for web and native user interfaces.",
    stargazers_count: 228000,
    forks_count: 46000,
    language: "JavaScript",
    updated_at: new Date().toISOString(),
    topics: ["react", "ui", "frontend", "declarative"],
  },
  {
    id: 11730342,
    name: "vue",
    html_url: "https://github.com/vuejs/vue",
    description:
      "Vue.js is a progressive, incrementally-adoptable JavaScript framework.",
    stargazers_count: 207000,
    forks_count: 33000,
    language: "TypeScript",
    updated_at: new Date().toISOString(),
    topics: ["vue", "framework", "frontend"],
  },
  {
    id: 54309641,
    name: "tailwindcss",
    html_url: "https://github.com/tailwindlabs/tailwindcss",
    description: "A utility-first CSS framework for rapid UI development.",
    stargazers_count: 81000,
    forks_count: 4200,
    language: "TypeScript",
    updated_at: new Date().toISOString(),
    topics: ["css", "tailwindcss", "design-system"],
  },
  {
    id: 2126244,
    name: "linux",
    html_url: "https://github.com/torvalds/linux",
    description: "Linux kernel source tree",
    stargazers_count: 178000,
    forks_count: 54000,
    language: "C",
    updated_at: new Date().toISOString(),
    topics: ["kernel", "linux", "os"],
  },
];

export async function fetchUserProfile(username) {
  const cleanUser = username.trim().toLowerCase();
  const cacheKey = `user:${cleanUser}`;

  if (cacheMap.has(cacheKey)) {
    return cacheMap.get(cacheKey);
  }

  try {
    const response = await fetch(
      `${BASE_URL}/users/${encodeURIComponent(cleanUser)}`,
      {
        headers: getHeaders(),
      },
    );

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`GitHub user "${username}" was not found.`);
      }
      if (response.status === 403) {
        if (DEMO_USERS[cleanUser]) {
          return DEMO_USERS[cleanUser];
        }
        throw new Error(
          "GitHub API rate limit reached (60 req/hr). Demo cached fallback available for 'torvalds' or 'gaearon', or add a PAT in settings.",
        );
      }
      throw new Error(`Failed to fetch user data (Status ${response.status}).`);
    }

    const data = await response.json();
    cacheMap.set(cacheKey, data);
    return data;
  } catch (err) {
    if (DEMO_USERS[cleanUser]) {
      return DEMO_USERS[cleanUser];
    }
    throw err;
  }
}

export async function fetchUserRepositories(username, sort = "updated") {
  const cleanUser = username.trim().toLowerCase();
  const cacheKey = `repos:${cleanUser}:${sort}`;

  if (cacheMap.has(cacheKey)) {
    return cacheMap.get(cacheKey);
  }

  try {
    const response = await fetch(
      `${BASE_URL}/users/${encodeURIComponent(cleanUser)}/repos?sort=${sort}&per_page=30`,
      { headers: getHeaders() },
    );

    if (!response.ok) {
      if (
        response.status === 403 &&
        (cleanUser === "torvalds" || cleanUser === "gaearon")
      ) {
        return DEMO_REPOS;
      }
      throw new Error(`Failed to fetch repositories for "${username}".`);
    }

    const data = await response.json();
    cacheMap.set(cacheKey, data);
    return data;
  } catch (err) {
    if (cleanUser === "torvalds" || cleanUser === "gaearon") {
      return DEMO_REPOS;
    }
    throw err;
  }
}

export async function searchRepositories(query, sort = "stars", language = "") {
  const cleanQuery = query.trim().toLowerCase();
  const cacheKey = `search:${cleanQuery}:${sort}:${language}`;

  if (cacheMap.has(cacheKey)) {
    return cacheMap.get(cacheKey);
  }

  try {
    let searchUrl = `${BASE_URL}/search/repositories?q=${encodeURIComponent(cleanQuery)}`;
    if (language) {
      searchUrl += `+language:${encodeURIComponent(language)}`;
    }
    searchUrl += `&sort=${sort}&order=desc&per_page=30`;

    const response = await fetch(searchUrl, { headers: getHeaders() });

    if (!response.ok) {
      if (response.status === 403) {
        return DEMO_REPOS;
      }
      throw new Error(
        `Failed to search repositories (Status ${response.status}).`,
      );
    }

    const data = await response.json();
    const items = data.items || [];
    cacheMap.set(cacheKey, items);
    return items;
  } catch (err) {
    return DEMO_REPOS;
  }
}
