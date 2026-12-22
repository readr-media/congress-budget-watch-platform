export const VISUALIZATION_PAGE_SIZE = 100;

// Keep each GraphQL response small enough for the API's memory budget. Return
// only a complete result so summaries can never use a silently truncated page.
export async function requestVisualizationProposals<T extends { id: string }>(
  endpoint: string,
  query: string,
  where: unknown,
  signal?: AbortSignal,
  fetcher: typeof fetch = fetch
): Promise<{ proposals: T[] }> {
  const proposals: T[] = [];
  const seen = new Set<string>();
  let after: string | undefined;

  for (;;) {
    signal?.throwIfAborted();
    const response = await fetcher(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/graphql-response+json",
      },
      body: JSON.stringify({
        query,
        variables: {
          where: after ? { AND: [where, { id: { gt: after } }] } : where,
          take: VISUALIZATION_PAGE_SIZE,
        },
      }),
      signal,
    });
    if (!response.ok) {
      throw new Error(`Unable to load visualization (HTTP ${response.status})`);
    }
    const result: {
      data?: { proposals?: T[] | null };
      errors?: unknown[];
    } = await response.json();
    signal?.throwIfAborted();
    if (result.errors?.length || !Array.isArray(result.data?.proposals)) {
      throw new Error("Incomplete visualization response");
    }
    const page = result.data.proposals;
    if (page.length > VISUALIZATION_PAGE_SIZE) {
      throw new Error("Visualization page exceeds the requested limit");
    }
    for (const proposal of page) {
      if (
        !proposal ||
        typeof proposal.id !== "string" ||
        !proposal.id ||
        seen.has(proposal.id)
      ) {
        throw new Error("Invalid or repeated visualization proposal");
      }
      seen.add(proposal.id);
      proposals.push(proposal);
    }
    if (page.length < VISUALIZATION_PAGE_SIZE) return { proposals };
    after = page[page.length - 1].id;
  }
}
