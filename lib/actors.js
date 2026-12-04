export const actors = {
  vscode: {
    id: 'pzu1mUc8ymlBnIH3D',
    name: 'wandersport/vscode-extension-opportunity-finder',
    event: 'extension-analyzed',
    input: {
      searchQueries: ['rest client', 'csv', 'markdown'],
      maxResultsPerQuery: 15,
      minInstalls: 10_000,
      minDaysSinceUpdate: 365,
      onlyOpportunities: true,
      minOpportunityScore: 60,
    },
  },
  github: {
    id: 'Wec8V4f0yrs7r4aVD',
    name: 'wandersport/github-repo-commercial-analyzer',
    event: 'repo-analyzed',
    input: {
      queries: ['archived:true license:mit stars:1000..5000'],
      maxResultsPerQuery: 3,
      minStars: 1000,
      checkFunding: false,
    },
  },
  store: {
    id: 'aZeNKknPEnmQp2FAk',
    name: 'wandersport/apify-store-opportunity-finder',
    event: 'listing-analyzed',
    input: {
      search: 'scraper',
      limit: 30,
      minTotalUsers: 500,
      onlyOpportunities: true,
    },
  },
};
