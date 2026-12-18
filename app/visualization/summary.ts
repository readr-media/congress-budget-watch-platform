type SummaryProposal = {
  isTotalReduction?: boolean | null;
  freezeAmount?: number | null;
  reductionAmount?: number | null;
  proposalTypes?: readonly string[] | null;
  proposers?: readonly { id: string; name?: string | null }[] | null;
  coSigners?: readonly { id: string; name?: string | null }[] | null;
};

type SummaryTotals = {
  reductionAmount: number;
  freezeAmount: number;
  reductionCount: number;
  freezeCount: number;
  otherCount: number;
};

// Consume the same filtered proposals as the chart so cached summaries cannot
// reintroduce drafts, merged children or historical children (or omit a new year).
export function summarizeProposals(
  proposals: readonly SummaryProposal[],
  person?: { value: string; label: string } | null
) {
  const selected = person
    ? proposals.filter((proposal) =>
        [...(proposal.proposers ?? []), ...(proposal.coSigners ?? [])].some(
          (p) => p.id === person.value || p.name === person.label
        )
      )
    : proposals;
  return selected
    .filter((proposal) => !proposal.isTotalReduction)
    .reduce<SummaryTotals>(
      (summary, proposal) => ({
        reductionAmount:
          summary.reductionAmount + (proposal.reductionAmount ?? 0),
        freezeAmount: summary.freezeAmount + (proposal.freezeAmount ?? 0),
        reductionCount:
          summary.reductionCount + (proposal.reductionAmount ? 1 : 0),
        freezeCount: summary.freezeCount + (proposal.freezeAmount ? 1 : 0),
        otherCount:
          summary.otherCount +
          (proposal.proposalTypes?.includes("other") ? 1 : 0),
      }),
      {
        reductionAmount: 0,
        freezeAmount: 0,
        reductionCount: 0,
        freezeCount: 0,
        otherCount: 0,
      }
    );
}
