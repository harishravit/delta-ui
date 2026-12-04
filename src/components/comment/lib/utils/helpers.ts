export { cn } from "cn";

export const getUserFallbackName = (name?: string): string => {
  return (name ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
};