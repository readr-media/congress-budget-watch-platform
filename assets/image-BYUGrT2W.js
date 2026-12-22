import{g as s}from"./gql-BuOAID3S.js";import{j as d}from"./jsx-runtime-4GcFY1QQ.js";s(`
  query GetBudgetsWithGovernment {
    budgets {
      id
      type
      year
      projectName
      projectDescription
      budgetAmount
      majorCategory
      mediumCategory
      minorCategory
      description
      government {
        id
        name
        category
      }
    }
    budgetsCount
  }
`);s(`
  query GetGovernments {
    governments {
      id
      name
      category
      description
    }
  }
`);const h=s(`
  query GetProposalGovernments($where: ProposalWhereInput!) {
    proposals(
      where: { AND: [$where, { publishStatus: { equals: "published" } }] }
    ) {
      government {
        id
        name
        category
        description
      }
    }
  }
`),r={all:["governments"],lists:()=>[...r.all,"list"],list:e=>[...r.lists(),{filters:e}],proposalLists:()=>[...r.all,"proposal-list"],proposalList:e=>[...r.proposalLists(),{filters:e}]},P=s(`
  query GetPeopleList {
    peopleList(orderBy: [{ name: asc }]) {
      id
      name
      type
      description
      party {
        id
        name
      }
    }
  }
`),l={all:["people"],lists:()=>[...l.all,"list"],list:e=>[...l.lists(),{filters:e}]};s(`
  query GetProposalsOrderedByIdDesc {
    proposals(
      orderBy: [{ id: desc }]
      where: { publishStatus: { equals: "published" } }
    ) {
      id
      description
      reason
      publishStatus
      result
      freezeAmount
      reductionAmount
      isTotalReduction
      cost
      budgetImageUrl
      proposalTypes
      recognitionAnswer
      unfreezeStatus
      government {
        id
        name
        category
        description
      }
      budget {
        id
        projectName
        budgetAmount
        year
        type
        majorCategory
        mediumCategory
        minorCategory
      }
      proposers {
        id
        name
        type
        description
      }
      coSigners {
        id
        name
        type
      }
    }
    proposalsCount(where: { publishStatus: { equals: "published" } })
  }
`);const _=s(`
  query GetProposalById($id: ID!) {
    proposals(
      take: 1
      where: { id: { equals: $id }, publishStatus: { equals: "published" } }
    ) {
      id
      description
      reason
      publishStatus
      result
      freezeAmount
      reductionAmount
      isTotalReduction
      cost
      budgetImageUrls
      budgetImageUrl
      proposalTypes
      recognitionAnswer
      unfreezeStatus
      unfreezeReport
      react_angry
      react_disappoint
      react_good
      react_whatever
      historicalParentProposals {
        id
        publishStatus
      }
      mergedParentProposals {
        id
        publishStatus
        proposers {
          id
          name
        }
      }
      government {
        id
        name
        category
        description
      }
      budget {
        id
        projectName
        projectDescription
        budgetAmount
        budgetUrl
        lastYearSettlement
        year
        type
        majorCategory
        mediumCategory
        minorCategory
        description
      }
      proposers {
        id
        name
        type
        description
      }
      coSigners {
        id
        name
        type
      }
      meetings(orderBy: [{ meetingDate: desc }]) {
        id
        displayName
        meetingDate
        description
        location
        meetingRecordUrl
        type
        committee {
          displayName
          name
          endDate
          startDate
        }
      }
      unfreezeHistory {
        id
        displayName
        meetingDate
        description
        location
        meetingRecordUrl
        type
        committee {
          displayName
          name
          endDate
          startDate
        }
      }
      mergedProposals(where: { publishStatus: { equals: "published" } }) {
        id
        proposers {
          id
          name
        }
      }
      historicalProposals(where: { publishStatus: { equals: "published" } }) {
        id
        meetings {
          id
        }
        proposers {
          id
          name
        }
      }
    }
  }
`),b=s(`
  query GetProposalYears {
    budgetYears(orderBy: [{ year: desc }]) {
      id
      year
      budgetProgress
      dataProgress
      unfreezeProgress
    }
  }
`),t={all:["proposals"],lists:()=>[...t.all,"list"],list:e=>[...t.lists(),{filters:e}],paginated:(e,a)=>[...t.lists(),"paginated",{where:e,year:a}],details:()=>[...t.all,"detail"],detail:e=>[...t.details(),e],years:()=>[...t.all,"years"]},S={all:["proposals"],lists:()=>[...t.all,"list"],list:e=>[...t.lists(),{filters:e}],paginated:(e,a,n,o,p)=>[...t.lists(),"paginated",{page:e,pageSize:a,sort:n,where:o,year:p}],details:()=>[...t.all,"detail"],detail:e=>[...t.details(),e],years:()=>[...t.all,"years"]},A=s(`
  query GetPaginatedProposals(
    $skip: Int!
    $take: Int!
    $orderBy: [ProposalOrderByInput!]!
    $where: ProposalWhereInput!
  ) {
    proposals(
      skip: $skip
      take: $take
      orderBy: $orderBy
      where: { AND: [$where, { publishStatus: { equals: "published" } }] }
    ) {
      id
      description
      year {
        id
        year
      }
      unfreezeStatus
      meetings {
        id
        type
        committee {
          displayName
          name
          endDate
          startDate
        }
      }
      reason
      result
      freezeAmount
      reductionAmount
      isTotalReduction
      cost
      proposalTypes
      react_angry
      react_disappoint
      react_good
      react_whatever
      government {
        id
        name
        category
      }
      budget {
        id
        budgetAmount
      }
      proposers {
        id
        name
      }
    }
    proposalsCount(
      where: { AND: [$where, { publishStatus: { equals: "published" } }] }
    )
  }
`),E=s(`
  mutation UPDATE_PROPOSAL_REACTS(
    $where: ProposalWhereUniqueInput!
    $data: ProposalUpdateInput!
  ) {
    updateProposal(where: $where, data: $data) {
      id
      react_angry
      react_disappoint
      react_good
      react_whatever
    }
  }
`),T=s(`
  query GetLatestBudgetYear($skip: Int!, $take: Int!) {
    budgetYears(orderBy: [{ year: desc }], skip: $skip, take: $take) {
      year
      budgetProgress
      dataProgress
      unfreezeProgress
    }
  }
`),R=s(`
  query GetBudgetYearsList {
    budgetYears(orderBy: [{ year: desc }]) {
      id
      year
    }
  }
`),i={all:["budgetYear"],list:(e=0,a=1)=>[...i.all,"list",{skip:e,take:a}],latest:()=>[...i.all,"latest"],years:()=>[...i.all,"years"]},$=s(`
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
`),u="/congress-budget-watch-platform/".replace(/\/$/,""),m=`${u}/`,I=500,c=/^([a-z][a-z\d+\-.]*:)?\/\//i,G=({src:e,...a})=>{const o=c.test(e)?e:`${m}${e.startsWith("/")?e.slice(1):e}`;return d.jsx("img",{src:o,...a})};export{h as G,G as I,m as S,E as U,P as a,T as b,i as c,$ as d,R as e,A as f,r as g,I as h,b as i,t as j,S as k,_ as l,l as p};
