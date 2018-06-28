// array in local storage for registered projects
let users = JSON.parse(localStorage.getItem('users')) || [];
let projects = JSON.parse(localStorage.getItem('projects'));
let entities = JSON.parse(localStorage.getItem('entities'));
let flows = JSON.parse(localStorage.getItem('flows'));
let flowPricing = JSON.parse(localStorage.getItem('flowPricing'));

if (projects === null) {
  projects = [
    {
      id: 1,
      name: 'Default Project',
      description: 'This is a short summary of the project',
      entities: [
        { id: 1, name: 'Entity One', description: 'This is a short summary of the entity' },
        { id: 2, name: 'Entity Two', description: null }
      ]
    },
    {
      id: 2,
      name: 'Second Project',
      description: null,
      entities: [
        { id: 3, name: 'Entity Three', description: 'This is a short summary of the entity' }
      ]
    }
  ];
}

if (entities === null) {
  entities = [
    {
      id: 1,
      name: 'Entity One',
      description: 'This is a short summary of the entity',
      projectId: 1,
      project: {
        id: 1,
        name: 'Default Project'
      },
      assemblies: [
        {
          id: 1,
          name: 'Assembly 1',
          flows: [
            {
              id: 1,
              name: 'Flow 1',
              type: 'inflow'
            },
            {
              id: 2,
              name: 'Flow 2',
              type: 'outflow'
            }
          ]
        },
        {
          id: 2,
          name: 'Assembly 2',
          flows: [
            {
              id: 3,
              name: 'Flow 3',
              type: 'inflow'
            }
          ]
        }
      ]
    },
    {
      id: 2,
      name: 'Entity Two',
      description: null,
      projectId: 1,
      project: {
        id: 1,
        name: 'Default Project'
      },
      assemblies: [
        { id: 3, name: 'Assembly 3' },
        { id: 4, name: 'Assembly 4' }
      ]
    },
    {
      id: 3,
      name: 'Entity Three',
      description: null,
      projectId: 2,
      project: {
        id: 2,
        name: 'Second Project'
      },
      assemblies: [
        { id: 3, name: 'Default Assembly' }
      ]
    }
  ];
}

if (flows === null) {
  flows = [
    {
      id: 1,
      name: 'Flow 1',
      type: 'inflow',
      unitPrice: 0,
      initialQuantity: 0,
      assetUsefulLife: 0
    },
    {
      id: 2,
      name: 'Flow 2',
      type: 'outflow',
      unitPrice: 0,
      initialQuantity: 0,
      assetUsefulLife: 0
    },
    {
      id: 3,
      name: 'Flow 3',
      type: 'inflow',
      unitPrice: 0,
      initialQuantity: 0,
      assetUsefulLife: 0
    }
  ];
}

if (flowPricing === null) {
  flowPricing = [
    {
      id: 1,
      cash: [0,0,0,0,0,0,0,0,0,0,0,0],
      recognition: [0,0,0,0,0,0,0,0,0,0,0,0]
    },
    {
      id: 2,
      cash: [0,0,0,0,0,0,0,0,0,0,0,0],
      recognition: [0,0,0,0,0,0,0,0,0,0,0,0],
      invoice: [0,0,0,0,0,0,0,0,0,0,0,0]
    },
    {
      id: 3,
      cash: [0,0,0,0,0,0,0,0,0,0,0,0],
      recognition: [0,0,0,0,0,0,0,0,0,0,0,0]
    }
  ];
}

export function configureBackendMock() {
  let realFetch = window.fetch;
  window.fetch = (url, opts) => {
    return new Promise((resolve, reject) => {
            // wrap in timeout to simulate server api call
      setTimeout(() => {

        // authenticate
        if (url.endsWith('/users/login') && opts.method === 'POST') {
                    // get parameters from post request
          let params = JSON.parse(opts.body);

                    // find if any user matches login credentials
          let filteredUsers = users.filter(user => {
            return user.username === params.username && user.password === params.password;
          });

          if (filteredUsers.length) {
                        // if login details are valid return user details and fake jwt token
            let user = filteredUsers[0];
            let responseJson = {
              // fake-token
              id: 'fake-token',
              ttl: 1209600,
              created: '2018-02-09T03:12:32.998Z',
              userId: user.id
            };
            // {
            //   id: user.id,
            //     username: user.username,
            //   firstName: user.firstName,
            //   lastName: user.lastName,
            //   token: 'fake-jwt-token',
            // }
            resolve({
              ok: true,
              json: () => responseJson
            });
          } else {
                        // else return error
            reject('Username or password is incorrect');
          }

          return;
        }

        if (url.endsWith('/users/logout') && opts.method === 'POST') {
          resolve({
            ok: true
          });
          return;
        }

          // get users
        if (url.endsWith('/users') && opts.method === 'GET') {
                    // check for fake auth token in header and return users if valid, this security is implemented server side in a real application
          if (opts.headers && opts.headers.Authorization === 'fake-token') {
            resolve({
              ok: true,
              json: () => users
            });
          } else {
                        // return 401 not authorised if token is null or invalid
            reject('Unauthorized');
          }

          return;
        }

        // get user by id
        if (url.match(/\/users\/\d+$/) && opts.method === 'GET') {
                    // check for fake auth token in header and return user if valid, this security is implemented server side in a real application
          if (opts.headers && opts.headers.Authorization === 'fake-token') {
                        // find user by id in users array
            let urlParts = url.split('/');
            let id = parseInt(urlParts[urlParts.length - 1]);
            let matchedUsers = users.filter(user => {
              return user.id === id;
            });
            let user = matchedUsers.length ? matchedUsers[0] : null;

                        // respond 200 OK with user
            resolve({
              ok: true,
              json: () => user
            });
          } else {
                        // return 401 not authorised if token is null or invalid
            reject('Unauthorized');
          }

          return;
        }

        // register user
        if (url.endsWith('/users') && opts.method === 'POST') {
                    // get new user object from post body
          let newUser = JSON.parse(opts.body);

                    // validation
          let duplicateUser = users.filter(user => {
            return user.email === newUser.email;
          }).length;
          if (duplicateUser) {
            reject('Email "' + newUser.username + '" is already taken');
            return;
          }

          // save new user
          newUser.id = users.length ? Math.max(...users.map(user => user.id)) + 1 : 1;
          users.push(newUser);
          localStorage.setItem('users', JSON.stringify(users));

                    // respond 200 OK
          resolve({
            ok: true,
            json: () => newUser
          });

          return;
        }

        // recover password
        if (url.endsWith('/users/recoverPassword') && opts.method === 'POST') {

          // respond 200 OK
          resolve({
            ok: true,
            json: () => ({})
          });

          return;
        }

        // delete user
        if (url.match(/\/users\/\d+$/) && opts.method === 'DELETE') {
                    // check for fake auth token in header and return user if valid, this security is implemented server side in a real application
          if (opts.headers && opts.headers.Authorization === 'fake-token') {
                        // find user by id in users array
            let urlParts = url.split('/');
            let id = parseInt(urlParts[urlParts.length - 1]);
            for (let i = 0; i < users.length; i++) {
              let user = users[i];
              if (user.id === id) {
                // delete user
                users.splice(i, 1);
                localStorage.setItem('users', JSON.stringify(users));
                break;
              }
            }

                        // respond 200 OK
            resolve({
              ok: true,
              json: () => ({})
            });
          } else {
                        // return 401 not authorised if token is null or invalid
            reject('Unauthorized');
          }

          return;
        }

        // PROJECTS

        // get projects
        if (url.endsWith('/projects') && opts.method === 'GET') {
          // check for fake auth token in header and return projects if valid, this security is implemented server side in a real application
          if (opts.headers && opts.headers.Authorization === 'fake-token') {
            resolve({
              ok: true,
              json: () => projects
            });
          } else {
            // return 401 not authorised if token is null or invalid
            reject('Unauthorized');
          }
          return;
        }

        // Get Project by id
        if (url.match(/\/projects\/\d+$/) && opts.method === 'GET') {
          // check for fake auth token in header and return project if valid, this security is implemented server side in a real application
          if (opts.headers && opts.headers.Authorization === 'fake-token') {
            // find project by id in projects array
            let urlParts = url.split('/');
            let id = parseInt(urlParts[urlParts.length - 1]);
            let matchedProjects = projects.filter(project => {
              return project.id === id;
            });
            let project = matchedProjects.length ? matchedProjects[0] : null;

            // respond 200 OK with project
            resolve({
              ok: true,
              json: () => project
            });
          } else {
            // return 401 not authorised if token is null or invalid
            reject('Unauthorized');
          }

          return;
        }

        // Create project
        if (url.endsWith('/projects') && opts.method === 'POST') {
          // get new project object from post body
          let newProject = JSON.parse(opts.body);

          // save new project
          newProject.id = projects.length ? Math.max(...projects.map(project => project.id)) + 1 : 1;
          projects.push(newProject);
          localStorage.setItem('projects', JSON.stringify(projects));

          // respond 200 OK
          resolve({
            ok: true,
            json: () => newProject
          });
          return;
        }

        // delete a project
        if (url.match(/\/projects\/\d+$/) && opts.method === 'OPTIONS') {

          console.log('OPTIONS Call');
          resolve({
            ok: true
          });
          return;
        }

        if (url.match(/\/projects\/\d+$/) && opts.method === 'DELETE') {

          if (opts.headers && opts.headers.Authorization === 'fake-token') {
            // find project by id in projects array
            let urlParts = url.split('/');
            let id = parseInt(urlParts[urlParts.length - 1]);
            for (let i = 0; i < projects.length; i++) {
              let project = projects[i];
              if (project.id === id) {
                // delete project
                projects.splice(i, 1);
                localStorage.setItem('projects', JSON.stringify(projects));
                break;
              }
            }
            // respond 200 OK
            resolve({
              ok: true,
              json: () => ({})
            });
          } else {
            // return 401 not authorised if token is null or invalid
            reject('Unauthorized');
          }
          return;
        }

        /// Entities

        // Get entity by id
        const RE_ENTITY_BY_ID = /\/entities\/(\d+)$/;
        if (url.match(RE_ENTITY_BY_ID) && opts.method === 'GET') {
          // check for fake auth token in header and return project if valid, this security is implemented server side in a real application
          if (opts.headers && opts.headers.Authorization === 'fake-token') {
            // find project by id in projects array
            let id = parseInt(url.match(RE_ENTITY_BY_ID)[1]);
            let matchedEntities = entities.filter(entity => {
              return entity.id === id;
            });
            let entity = matchedEntities.length ? matchedEntities[0] : null;

            // respond 200 OK with project
            resolve({
              ok: true,
              json: () => entity
            });
          } else {
            // return 401 not authorised if token is null or invalid
            reject('Unauthorized');
          }

          return;
        }

        // Get assemblies by entity id
        const RE_ENTITY_ASSEMBLIES = /\/entities\/(\d+)\/assemblies$/;
        if (url.match(RE_ENTITY_ASSEMBLIES) && opts.method === 'GET') {
          // check for fake auth token in header and return project if valid, this security is implemented server side in a real application
          if (opts.headers && opts.headers.Authorization === 'fake-token') {
            // find project by id in projects array
            let id = parseInt(url.match(RE_ENTITY_ASSEMBLIES)[1]);
            let matchedEntities = entities.filter(entity => {
              return entity.id === id;
            });
            let entity = matchedEntities.length ? matchedEntities[0] : null;

            // respond 200 OK with project
            resolve({
              ok: true,
              json: () => entity && entity.assemblies
            });
          } else {
            // return 401 not authorised if token is null or invalid
            reject('Unauthorized');
          }

          return;
        }

        /// Flows

        // Get flow by id
        const RE_FLOW_BY_ID = /\/flows\/(\d+)$/;
        if (url.match(RE_FLOW_BY_ID) && opts.method === 'GET') {
          // check for fake auth token in header and return project if valid, this security is implemented server side in a real application
          if (opts.headers && opts.headers.Authorization === 'fake-token') {
            // find project by id in projects array
            let id = parseInt(url.match(RE_FLOW_BY_ID)[1]);
            let matchedEntities = flows.filter(flow => {
              return flow.id === id;
            });
            let flow = matchedEntities.length ? matchedEntities[0] : null;

            // respond 200 OK with project
            resolve({
              ok: true,
              json: () => flow
            });
          } else {
            // return 401 not authorised if token is null or invalid
            reject('Unauthorized');
          }

          return;
        }

        // Get flow by id
        const RE_FLOW_PRICING_BY_ID = /\/flows\/(\d+)\/pricing$/;
        if (url.match(RE_FLOW_PRICING_BY_ID) && opts.method === 'GET') {
          // check for fake auth token in header and return project if valid, this security is implemented server side in a real application
          if (opts.headers && opts.headers.Authorization === 'fake-token') {
            // find project by id in projects array
            let id = parseInt(url.match(RE_FLOW_PRICING_BY_ID)[1]);
            let matchedPricing = flowPricing.filter(pricing => {
              return pricing.id === id;
            });
            let pricing = matchedPricing.length ? matchedPricing[0] : null;

            // respond 200 OK with project
            resolve({
              ok: true,
              json: () => pricing
            });
          } else {
            // return 401 not authorised if token is null or invalid
            reject('Unauthorized');
          }

          return;
        }



        // pass through any requests not handled above
        realFetch(url, opts).then(response => resolve(response));

      }, 500);
    });
  }
}
