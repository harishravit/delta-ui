export { cn } from "cn";

export const formatCommentTime = (date: string): string => {
  const now = Date.now();
  const created = new Date(date).getTime();

  if (Number.isNaN(created)) return "";

  const diff = Math.max(0, now - created);

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  if (seconds < 60) return "just now";
  if (minutes < 60) return `${String(minutes).padStart(2, "")}m`;
  if (hours < 24) return `${String(hours).padStart(2, "")}h ago`;
  if (days < 30) return `${String(days).padStart(2, "")} day ago`;
  if (months < 12) return `${months}mon ago`;

  return `${years}y`;
};

const TIME_UNITS = [
  { unit: "year", seconds: 60 * 60 * 24 * 365 },
  { unit: "month", seconds: 60 * 60 * 24 * 30 },
  { unit: "week", seconds: 60 * 60 * 24 * 7 },
  { unit: "day", seconds: 60 * 60 * 24 },
  { unit: "hour", seconds: 60 * 60 },
  { unit: "minute", seconds: 60 },
] as const;

/**
 * Relative time in YouTube / Reddit style.
 * @param date Any string `new Date()` can parse (e.g. an ISO string).
 * @returns "just now", "1 minute ago", "5 hours ago", "4 days ago",
 * "2 weeks ago", "3 months ago", "1 year ago". Returns "" for an invalid date.
 * Future dates return "just now".
 */
export const timeAgo = (date: string): string => {
  const created = new Date(date).getTime();
  if (Number.isNaN(created)) return "";

  const seconds = Math.max(0, Math.floor((Date.now() - created) / 1000));

  for (const { unit, seconds: unitSeconds } of TIME_UNITS) {
    const value = Math.floor(seconds / unitSeconds);
    if (value >= 1) return `${value} ${unit}${value === 1 ? "" : "s"} ago`;
  }

  return "just now";
};

export const getUserFallbackName = (name?: string): string => {
  return (name ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
};

// Notion-style illustrated avatars
export const getAvatar = (seed: string) =>
  `https://api.dicebear.com/9.x/notionists/svg?seed=${encodeURIComponent(seed)}`;

export const getParentCommentID = (commentId: string) => {
  const commentContent = document.querySelector(
    `[data-comment-id="${commentId}"]`
  );
  console.log(commentId, commentContent);
};

