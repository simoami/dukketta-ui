/*import { authHeader } from 'core/helpers/auth-header';
import { cachingFetch } from 'core/helpers/cached-fetch';
import { handleResponse } from 'core/helpers/common';

const apiServer = __CONFIG__.apiServer;
const serverUrl = `${apiServer.url}${apiServer.basePath}`;*/

export function list() {
  /*
  TODO: fetch the dashboard configs from the API service
  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };
  return fetch(`${serverUrl}/dashboards`, requestOptions).then(handleResponse);
  */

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
          component: 'TestWidget'
        },
        {
          id: 2,
          title: 'Total Receivables',
          subtitle: 'Trend of receivables as setup in the projects',
          description: 'Trend of receivables as setup in the projects',
          size: 'm',
          component: 'TestWidget'
        },
        {
          id: 3,
          title: 'Cash Flow',
          subtitle: 'Cash flow as setup in the projects',
          description: 'Trend of receivables as setup in the projects',
          size: 'l',
          component: 'TestWidget2'
        }
      ]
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
          component: 'TestWidget'
        },
        {
          id: 5,
          title: 'Total Receivables 2',
          subtitle: 'Trend of receivables as setup in the projects',
          description: 'Trend of receivables as setup in the projects',
          size: 'm',
          component: 'TestWidget'
        }
      ]
    }
  ];
  return new Promise(res => setTimeout(() => res(data), 1000));
}
