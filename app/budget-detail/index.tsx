import { useParams, Navigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { useMediaQuery } from "usehooks-ts";
import { execute } from "~/graphql/execute";
import { GET_PROPOSAL_BY_ID_QUERY, proposalQueryKeys } from "~/queries";
import { ERROR_REDIRECT_ROUTE, GQL_ENDPOINTS } from "~/constants/endpoints";
import BudgetDetailSkeleton from "~/components/skeleton/budget-detail-skeleton";
import {
  formatBudgetCategory,
  formatMergedProposals,
  formatNumber,
  getProposalTypeDisplay,
  getResultDisplay,
  getUnfreezeStatusDisplay,
  meetingsToTimeline,
  hasMergedProposals,
  hasHistoricalProposals,
  getProposalImageUrls,
} from "./helpers";
import type { Proposal } from "~/graphql/graphql";
import BudgetDetailView from "./BudgetDetailView";
import { GET_PROPOSAL_DISCUSSIONS_QUERY } from "~/queries/discussion.queries";
import { requestDiscussions } from "./discussion-request";
import { publishedRelation } from "./published-relations";

const BudgetDetail = () => {
  const { id } = useParams();
  const isDesktop = useMediaQuery("(min-width: 768px)");

  // Fetch proposal data
  const { data, isLoading, isError } = useQuery({
    queryKey: proposalQueryKeys.detail(id!),
    queryFn: () => execute(GET_PROPOSAL_BY_ID_QUERY, { id: id! }),
    enabled: !!id, // Only run query if id exists
  });
  const publicProposal = data?.proposals?.[0];
  const discussions = useQuery({
    queryKey: [...proposalQueryKeys.detail(id!), "discussions"],
    queryFn: ({ signal }) =>
      requestDiscussions(
        GQL_ENDPOINTS,
        String(GET_PROPOSAL_DISCUSSIONS_QUERY),
        id!,
        signal
      ),
    enabled:
      !!publicProposal && import.meta.env.VITE_DISCUSSIONS_ENABLED !== "false",
  });

  // Handle loading and error states
  if (isLoading) return <BudgetDetailSkeleton isDesktop={isDesktop} />;
  if (isError) return <Navigate to={ERROR_REDIRECT_ROUTE} replace />;
  if (!publicProposal) {
    return <div className="container mx-auto p-4 pt-16">找不到提案</div>;
  }

  const proposal = publicProposal as Proposal;
  return (
    <ProposalDetailContent
      proposal={proposal}
      discussions={discussions.data?.records}
    />
  );
};

export const ProposalDetailContent = ({
  proposal,
  discussions,
  isPreview = false,
}: {
  proposal: Proposal;
  discussions?: unknown;
  isPreview?: boolean;
}) => {
  const ShowLastYearData = false;
  const isDesktop = useMediaQuery("(min-width: 768px)");
  proposal = {
    ...proposal,
    historicalParentProposals: publishedRelation(
      proposal.historicalParentProposals
    ),
    mergedParentProposals: publishedRelation(proposal.mergedParentProposals),
  };

  // Transform data for rendering
  const timelineData = meetingsToTimeline(
    proposal.meetings,
    proposal.historicalProposals,
    proposal.unfreezeHistory
  );
  const mergedProposalsData = formatMergedProposals(
    proposal.mergedProposals,
    proposal.mergedParentProposals,
    proposal
  );
  const hasMerged = hasMergedProposals(proposal);

  const imageUrls = getProposalImageUrls(
    proposal.budgetImageUrls,
    proposal.budgetImageUrl
  );

  // Prepare display values
  const budget = proposal.budget;
  const proposerName = proposal.proposers
    ?.map((proposer) => proposer.name)
    .join("、");
  const cosignersText =
    proposal.coSigners && proposal.coSigners.length > 0
      ? proposal.coSigners.map((s) => s.name).join("、")
      : "無";
  const proposalType = getProposalTypeDisplay(proposal.proposalTypes);
  const resultText = getResultDisplay(proposal.result);
  const parentProposalId =
    proposal.historicalParentProposals?.id ??
    proposal.mergedParentProposals?.id;
  const unfreezeStatusValue = proposal.unfreezeStatus?.trim();
  const hasUnfreezeStatus = Boolean(unfreezeStatusValue);
  const unfreezeStatusDisplay = hasUnfreezeStatus
    ? (getUnfreezeStatusDisplay(unfreezeStatusValue) ?? "未知狀態")
    : "";
  const shouldShowUnfreezeSection = hasUnfreezeStatus;
  const unfreezeReportUrl = proposal.unfreezeReport?.trim() || "";

  const budgetCategory = formatBudgetCategory(
    proposal.budget?.majorCategory,
    proposal.budget?.mediumCategory,
    proposal.budget?.minorCategory
  );
  const hasBudgetCategory =
    Boolean(budget?.majorCategory) ||
    Boolean(budget?.mediumCategory) ||
    Boolean(budget?.minorCategory);
  const projectDescription = budget?.projectDescription ?? "";
  const hasProjectDescription = projectDescription.trim().length > 0;
  type BudgetWithHistorical = typeof budget & {
    lastYearLegalBudget?: number | null;
    lastYearComparison?: number | null;
  };
  const budgetWithHistorical = budget as BudgetWithHistorical | null;
  const lastYearSettlementValue = budget?.lastYearSettlement;
  const hasLastYearSettlement =
    lastYearSettlementValue !== null && lastYearSettlementValue !== undefined;
  const lastYearLegalBudgetValue =
    budgetWithHistorical?.lastYearLegalBudget ?? null;
  const hasLastYearLegalBudget =
    lastYearLegalBudgetValue !== null && lastYearLegalBudgetValue !== undefined;
  const lastYearComparisonValue =
    budgetWithHistorical?.lastYearComparison ?? null;
  const hasLastYearComparison =
    lastYearComparisonValue !== null && lastYearComparisonValue !== undefined;
  const shouldShowBudgetInfo =
    hasBudgetCategory ||
    hasProjectDescription ||
    hasLastYearSettlement ||
    hasLastYearLegalBudget ||
    hasLastYearComparison;
  const budgetCategoryDisplay = hasBudgetCategory ? budgetCategory : "";
  const projectDescriptionDisplay = hasProjectDescription
    ? projectDescription
    : "";
  const lastYearSettlementDisplay = hasLastYearSettlement
    ? formatNumber(lastYearSettlementValue)
    : "";
  const lastYearLegalBudgetDisplay = hasLastYearLegalBudget
    ? formatNumber(lastYearLegalBudgetValue)
    : "";
  const lastYearComparisonDisplay = hasLastYearComparison
    ? formatNumber(lastYearComparisonValue)
    : "";
  const showLastYearSection = ShowLastYearData && shouldShowBudgetInfo;
  const proposalKey = `${proposal.id}-${proposal.react_good}-${proposal.react_angry}-${proposal.react_disappoint}-${proposal.react_whatever}`;

  return (
    <BudgetDetailView
      isDesktop={isDesktop}
      proposal={proposal}
      timelineData={timelineData}
      mergedProposalsData={mergedProposalsData}
      hasMerged={hasMerged}
      imageUrls={imageUrls}
      proposerName={proposerName || ""}
      cosignersText={cosignersText}
      proposalType={proposalType}
      resultText={resultText}
      parentProposalId={parentProposalId}
      hasHistoricalProposals={hasHistoricalProposals(proposal)}
      shouldShowUnfreezeSection={shouldShowUnfreezeSection}
      unfreezeStatusDisplay={unfreezeStatusDisplay}
      unfreezeReportUrl={unfreezeReportUrl}
      budgetCategoryDisplay={budgetCategoryDisplay}
      projectDescriptionDisplay={projectDescriptionDisplay}
      lastYearSettlementDisplay={lastYearSettlementDisplay}
      lastYearLegalBudgetDisplay={lastYearLegalBudgetDisplay}
      lastYearComparisonDisplay={lastYearComparisonDisplay}
      showLastYearSection={showLastYearSection}
      shouldShowBudgetInfo={shouldShowBudgetInfo}
      proposalKey={proposalKey}
      discussions={discussions}
      isPreview={isPreview}
    />
  );
};

export default BudgetDetail;
