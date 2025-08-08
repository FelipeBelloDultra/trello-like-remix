export function getInitials(name?: string | null): string {
  if (!name || typeof name !== "string") return "";

  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) return "";

  return parts
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");
}

export function generateKey(prefix = "key"): string {
  return `${prefix}__${Math.random().toString(36).slice(2, 10)}`;
}
