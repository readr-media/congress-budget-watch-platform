import { graphql } from "~/graphql";

export const GET_PROPOSAL_DISCUSSIONS_QUERY = graphql(`
  query GetProposalDiscussions($id: ID!) {
    proposalDiscussions(
      where: {
        proposals: { some: { id: { equals: $id } } }
        publishStatus: { equals: "published" }
      }
    ) {
      id
      committee
      caseNumber
      outcome
      outcomeConfirmation
      excerpt
      meeting {
        id
        displayName
        meetingDate
        location
        meetingRecordUrl
      }
    }
  }
`);
