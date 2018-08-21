const data = [
  // Root categories
  {
    id: 10,
    title: 'Revenue'
  },
  {
    id: 20,
    title: 'Expense'
  },
  {
    id: 30,
    title: 'Income'
  },
  // Sub categories
  {
    id: 40,
    title: 'Salaries & Wages',
    parentId: 20
  }, {
    id: 50,
    title: 'Benefits',
    parentId: 20
  }, {
    id: 60,
    title: 'Travel, Living & Entertainment',
    parentId: 20
  }, {
    id: 70,
    title: 'Other Miscellaneous Expenses',
    parentId: 20
  }, {
    id: 80,
    title: 'Outside Services',
    parentId: 20
  }, {
    id: 90,
    title: 'Rentals & Leases',
    parentId: 20
  }, {
    id: 100,
    title: 'Facilities',
    parentId: 20
  }, {
    id: 110,
    title: 'Research & Development',
    parentId: 20
  }, {
    id: 120,
    title: 'Interest Expense - Net Operating',
    parentId: 20
  }, {
    id: 130,
    title: 'Interest Income - Net Operating',
    parentId: 30
  }, {
    id: 140,
    title: 'Unusual Expense',
    parentId: 20
  }, {
    id: 150,
    title: 'Unusual Income',
    parentId: 30
  }, {
    id: 160,
    title: 'Other Operating Expenses',
    parentId: 20
  }, {
    id: 170,
    title: 'Other Operating Income',
    parentId: 30
  }, {
    id: 180,
    title: 'Depreciation/Amortization',
    parentId: 20
  }, {
    id: 190,
    title: 'Interest Expense, Net Non-Operating',
    parentId: 20
  }, {
    id: 200,
    title: 'Interest Income, Net Non-Operating',
    parentId: 30
  }, {
    id: 210,
    title: 'Loss on Sale of Assets',
    parentId: 20
  }, {
    id: 220,
    title: 'Gain on Sale of Assets',
    parentId: 20
  }, {
    id: 230,
    title: 'Other Expense',
    parentId: 20
  }, {
    id: 240,
    title: 'Other Income',
    parentId: 30
  }, {
    id: 250,
    title: 'Taxes',
    parentId: 20
  }, {
    id: 260,
    title: 'Minority Interest',
    parentId: 30
  }, {
    id: 270,
    title: 'Discontinued Ops',
    parentId: 30
  }, {
    id: 280,
    title: 'Extraordinary Items',
    parentId: 30
  }, {
    id: 290,
    title: 'Account Change',
    parentId: 30
  }, {
    id: 300,
    title: 'Other',
    parentId: 30
  }, {
    id: 310,
    title: 'Dividends',
    parentId: 20
  },

  // CHILDREN
  {
    id: 1000,
    parentId: 10,
    title: 'Revenue',
    description: 'Money that comes in from the sale of your product. This is a direct cost.  Example would be if you sold lemonade, the sale of the iPhone would be recorded here.',
    type: 'inflow',
    profitLoss: 'direct',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1100,
    parentId: 20,
    title: 'Cost of Goods Sold',
    description: 'Cost of a product you have sold. This is the direct cost. So if you sold lemonade, the cost of a glass of lemonade, (sugar, water, lemons) would be recorded here.',
    type: 'outflow',
    profitLoss: 'direct',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1200,
    parentId: 40,
    title: 'Exempt',
    description: 'A cost to run your business.  This one is for employees that are salaried.  You have several lemonade stands and you need someone to help with management',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },{
    id: 1201,
    parentId: 40,
    title: 'Non-Exempt',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },{
    id: 1202,
    parentId: 40,
    title: 'Officers',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },{
    id: 1203,
    parentId: 40,
    title: 'Incentives',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },{
    id: 1204,
    parentId: 40,
    title: 'Commissions',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },{
    id: 1205,
    parentId: 40,
    title: 'Overtime',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1206,
    parentId: 40,
    title: 'Severence',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1300,
    parentId: 50,
    title: '401K Match',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1301,
    parentId: 50,
    title: 'Allocations to Other Departments',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1302,
    parentId: 50,
    title: 'Education Assistance / Training & Educ',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1303,
    parentId: 50,
    title: 'Workers Comp',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1304,
    parentId: 50,
    title: 'Medical & Dental',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1305,
    parentId: 50,
    title: 'Group Life',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1306,
    parentId: 50,
    title: 'Employee Benefits',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1307,
    parentId: 50,
    title: 'FICA',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1308,
    parentId: 50,
    title: 'Unemployment',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },

  {
    id: 1400,
    parentId: 60,
    title: 'Airfares',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1401,
    parentId: 60,
    title: 'Lodging',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1402,
    parentId: 60,
    title: 'Meals',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1403,
    parentId: 60,
    title: 'Entertainment',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1404,
    parentId: 60,
    title: 'Auto Leasing',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1405,
    parentId: 60,
    title: 'Auto Expense',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1406,
    parentId: 60,
    title: 'Conventions & Seminars',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1407,
    parentId: 60,
    title: 'Miscellaneous',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1408,
    parentId: 60,
    title: 'Cellphones & Pagers',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },

  {
    id: 1500,
    parentId: 70,
    title: 'Bad Debts',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1501,
    parentId: 70,
    title: 'Bank Charges',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1502,
    parentId: 70,
    title: 'Computer & Software Related',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1503,
    parentId: 70,
    title: 'Contributions / Donations',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1504,
    parentId: 70,
    title: 'Dues & Subscriptions',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1505,
    parentId: 70,
    title: '',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1506,
    parentId: 70,
    title: 'Auto & General',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1507,
    parentId: 70,
    title: 'Office Supplies & Expense',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1508,
    parentId: 70,
    title: 'Postage',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1509,
    parentId: 70,
    title: 'Misc. Taxes & Licenses',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },


  {
    id: 1600,
    parentId: 80,
    title: 'Advertising Expense',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1601,
    parentId: 80,
    title: 'Legal Fees',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1602,
    parentId: 80,
    title: 'Accounting',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1603,
    parentId: 80,
    title: 'Consultant Fees',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1604,
    parentId: 80,
    title: 'Promotional Expense',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1605,
    parentId: 80,
    title: 'Recruiting Fees',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1606,
    parentId: 80,
    title: 'Contract Labor',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1607,
    parentId: 80,
    title: 'Janitorial Service',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1608,
    parentId: 80,
    title: 'Security',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },

  {
    id: 1700,
    parentId: 90,
    title: 'Office Rent',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1701,
    parentId: 90,
    title: 'Equipment Rental',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1702,
    parentId: 90,
    title: 'Office Equipment',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1703,
    parentId: 90,
    title: 'Vehicle Leases',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },

  {
    id: 1800,
    parentId: 100,
    title: 'Telephone & Fax',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1801,
    parentId: 100,
    title: 'Utilities',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1802,
    parentId: 100,
    title: 'Electricity',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1803,
    parentId: 100,
    title: 'Water',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1804,
    parentId: 100,
    title: 'Building',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1805,
    parentId: 100,
    title: 'Office Equipment',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1806,
    parentId: 100,
    title: 'Real Estate Taxes',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 1807,
    parentId: 100,
    title: 'Internet',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },

  {
    id: 1900,
    parentId: 110,
    title: 'Research & Development',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },

  {
    id: 2000,
    parentId: 120,
    title: 'Interest Expense - Net Operating',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 2100,
    parentId: 130,
    title: 'Interest Income - Net Operating',
    description: '',
    type: 'inflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 2200,
    parentId: 140,
    title: 'Unusual Expense',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 2300,
    parentId: 150,
    title: 'Unusual Income',
    description: '',
    type: 'inflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 2400,
    parentId: 160,
    title: 'Other Operating Expenses',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 2500,
    parentId: 170,
    title: 'Other Operating Income',
    description: '',
    type: 'inflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 2600,
    parentId: 180,
    title: 'Depreciation / Amortization',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 2700,
    parentId: 190,
    title: 'Interest Expense, Net Non-Operating',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },

  {
    id: 2800,
    parentId: 200,
    title: 'Interest Income, Net Non-Operating',
    description: '',
    type: 'inflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },

  {
    id: 2900,
    parentId: 210,
    title: 'Taxes',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  },
  {
    id: 3000,
    parentId: 220,
    title: 'Dividends',
    description: '',
    type: 'outflow',
    profitLoss: 'indirect',
    cashFlow: 'operating',
    balanceSheet: 'retained-earnings',
    frequency: 'recurring'
  }

];

export const flowPresetService = {
  getAll
};

// const apiServer = __CONFIG__.apiServer;
// const serverUrl = `${apiServer.url}${apiServer.basePath}`;

function getAll() {
  // const requestOptions = {
  //   method: 'GET',
  //   headers: authHeader()
  // };
  // return fetch(`${serverUrl}/assembly/${id}/flows`, requestOptions).then(handleResponse);
  return Promise.resolve(data);
}

// function handleResponse(response) {
//   if (!response.ok) {
// return response.json()
//   .then((res) => {
//     return Promise.reject(res && res.error ? res.error.message : response.statusText)
//   });
//   }
//   if (response.status === 204 || response.status === 205) {
//     return null;
//   }
//   return response.json();
// }
