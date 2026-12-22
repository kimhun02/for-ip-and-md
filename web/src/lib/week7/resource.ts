export type Resource = {
  id: string;
  code: string;
  name: string;
  priceSatang?: number;
  isActive: boolean;
};

function isResource(value: unknown): value is Resource {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const row = value as Record<string, unknown>;
  if (
    row.priceSatang !== undefined &&
    (typeof row.priceSatang !== "number" ||
      !Number.isInteger(row.priceSatang) ||
      row.priceSatang < 0)
  ) {
    return false;
  }

  return (
    typeof row.id === "string" &&
    row.id.trim() !== "" &&
    typeof row.code === "string" &&
    row.code.trim() !== "" &&
    typeof row.name === "string" &&
    row.name.trim() !== "" &&
    typeof row.isActive === "boolean"
  );
}

export function isResourceList(value: unknown): value is Resource[] {
  if (!Array.isArray(value)) {
    return false;
  }

  const seenIds = new Set<string>();
  for (const item of value) {
    if (!isResource(item) || seenIds.has(item.id)) {
      return false;
    }
    seenIds.add(item.id);
  }
  return true;
}
