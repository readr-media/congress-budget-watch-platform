import { graphql } from "~/graphql";

export const GET_VISUALIZATION_PROPOSALS_QUERY = graphql(`
  query GetVisualizationProposals(
    $where: ProposalWhereInput!
    $take: Int = 100
  ) {
    proposals(
      take: $take
      orderBy: [{ id: asc }]
      where: {
        AND: [
          $where
          {
            publishStatus: { equals: "published" }
            mergedParentProposals: null
            historicalParentProposals: null
          }
        ]
      }
    ) {
      id
      ...VisualizationProposalWithContext
    }
  }

  fragment VisualizationProposalWithContext on Proposal {
    ...VisualizationProposalBase
    government {
      name
      category
    }
    year {
      year
    }
  }

  fragment VisualizationProposalBase on Proposal {
    id
    freezeAmount
    reductionAmount
    isTotalReduction
    proposalTypes
    coSigners {
      id
      name
    }
    proposers {
      id
      name
      party {
        name
        color
      }
    }
  }
`);
