export function list () {
  const data = [
    {
      id: 1,
      title: 'Financial Performance',
      isDefault: true,
      widgets: [
        {
          id: 1,
          title: 'Total Revenue',
          subtitle: 'Revenue breakdown by quarter',
          description: 'Revenue breakdown by quarter',
          size: 'm',
          component: 'TestWidget',
        },
        {
          id: 2,
          title: 'Total Receivables',
          subtitle: 'Trend of receivables as setup in the projects',
          description: 'Trend of receivables as setup in the projects',
          size: 'm',
          component: 'TestWidget',
        },
        {
          id: 3,
          title: 'Cash Flow',
          subtitle: 'Cash flow as setup in the projects',
          description: 'Trend of receivables as setup in the projects',
          size: 'l',
          component: 'TestWidget2',
        },
      ],
    },
    {
      id: 2,
      title: 'Accounts Summary',
      isDefault: false,
      widgets: [
        {
          id: 4,
          title: 'Total Revenue 2',
          subtitle: 'Revenue breakdown by quarter',
          description: 'Revenue breakdown by quarter',
          size: 'm',
          component: 'TestWidget',
        },
        {
          id: 5,
          title: 'Total Receivables 2',
          subtitle: 'Trend of receivables as setup in the projects',
          description: 'Trend of receivables as setup in the projects',
          size: 'm',
          component: 'TestWidget',
        },
      ],
    },
  ]
  return new Promise(resolve => setTimeout(() => resolve(data), 1000))
}
