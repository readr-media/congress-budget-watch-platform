// Keystone's to-one relations cannot take a `where` filter. Keep unpublished
// parents out of the rendered links; to-many relations are filtered in GraphQL.
export function publishedRelation<T extends { publishStatus?: string | null }>(
  relation: T | null | undefined
): T | null {
  return relation?.publishStatus === "published" ? relation : null;
}
