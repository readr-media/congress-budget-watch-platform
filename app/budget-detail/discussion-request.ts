export interface DiscussionResponse {
  records: unknown[];
  supported: boolean;
}

// Optional enrichment is fetched separately so older APIs and import batches
// continue to use the original proposal query without new required fields.
export async function requestDiscussions(
  endpoint: string,
  query: string,
  id: string,
  signal?: AbortSignal,
  fetcher: typeof fetch = fetch
): Promise<DiscussionResponse> {
  const response = await fetcher(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ query, variables: { id } }),
    signal,
  });
  const result: {
    data?: { proposalDiscussions?: unknown };
    errors?: { message?: string }[];
  } = await response.json();
  const errors = Array.isArray(result.errors) ? result.errors : [];
  if (
    [200, 400].includes(response.status) &&
    errors.length > 0 &&
    errors.every((error) =>
      /^Cannot query field "proposalDiscussions" on type "Query"\./.test(
        error?.message ?? ""
      )
    )
  )
    return { records: [], supported: false };

  if (
    !response.ok ||
    errors.length ||
    !result.data ||
    !("proposalDiscussions" in result.data)
  )
    throw new Error(
      `Unable to load discussion excerpts (HTTP ${response.status})`
    );
  const records = result.data.proposalDiscussions;
  if (records !== null && !Array.isArray(records))
    throw new Error("Invalid discussion response");
  return { records: records ?? [], supported: true };
}
