import fs from "node:fs";
import path from "node:path";
import { ContentValidationError } from "@/lib/schemas/content-loaders";
import {
  PersonalServicesDataSchema,
  type PersonalServicesData,
} from "@/lib/schemas/service-schema";

const SAFE_SLUG_RE = /^[a-z0-9_-]+$/i;

/**
 * Server-only loader for projects/<slug>/data/services.json.
 * Returns null when the active project does not ship personal services data.
 * Throws ContentValidationError when the file exists but is malformed.
 */
export function loadPersonalServicesData(slug: string): PersonalServicesData | null {
  if (!SAFE_SLUG_RE.test(slug)) {
    throw new ContentValidationError(`Invalid project slug: "${slug}"`, slug);
  }

  const projectsRoot = path.resolve(process.cwd(), "projects");
  const filePath = path.resolve(projectsRoot, slug, "data", "services.json");

  if (!filePath.startsWith(projectsRoot + path.sep)) {
    throw new ContentValidationError(`Path escapes projects root: "${filePath}"`, filePath);
  }

  if (!fs.existsSync(filePath)) {
    return null;
  }

  let raw: unknown;
  try {
    raw = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  } catch (err) {
    throw new ContentValidationError(
      `Failed to parse ${filePath}: ${err instanceof Error ? err.message : String(err)}`,
      filePath,
    );
  }

  const parsed = PersonalServicesDataSchema.safeParse(raw);
  if (!parsed.success) {
    throw new ContentValidationError(
      `Schema validation failed for ${filePath}: ${JSON.stringify(parsed.error.format(), null, 2)}`,
      filePath,
    );
  }

  return parsed.data;
}
