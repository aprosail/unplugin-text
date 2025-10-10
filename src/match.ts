import { minimatch } from "minimatch"

/**
 * Whether a file id matches the specified include and exclude patterns.
 *
 * 1. This function uses `minimatch` patterns to check.
 * 2. When no include patterns are provided, returns false.
 * 3. When exclude patterns are provided and the id matches any, returns false.
 * 4. When include patterns are provided and the id matches any, returns true.
 * 5. When the id doesn't match any include patterns, returns false.
 *
 * @param id the file ID or path to check against the patterns.
 * @param include `minimatch` pattern(s) to include.
 * @param exclude `minimatch` pattern(s) to exclude.
 * @returns true if the id should be included, false otherwise.
 */
export default function (
  id: string,
  include?: string | string[],
  exclude?: string | string[],
) {
  if (!include) return false
  if (exclude) {
    const excludePatterns = Array.isArray(exclude) ? exclude : [exclude]
    for (const pattern of excludePatterns) {
      if (minimatch(id, pattern)) return false
    }
  }
  const includePatterns = Array.isArray(include) ? include : [include]
  return includePatterns.some((pattern) => minimatch(id, pattern))
}
