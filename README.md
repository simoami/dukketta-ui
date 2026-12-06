# Dukketta UI

React front end for Dukketta.

Dukketta is a financial forecasting SaaS. Users build a project for a company, model revenue, costs, financing and cash flows, and get P&L, balance sheet and cash-flow statements by month, quarter and year, with Excel export. Each customer organization is a tenant with its own members, roles and subdomain.

Stack: React, TypeScript and JavaScript, Vite, Material-UI, MobX, TanStack Query, Formik, Handsontable, Recharts, i18next.

## Run locally

Requirements: Node 16+, Yarn.

1. Add local host names (each tenant is served on its own subdomain):
   ```
   127.0.0.1  dukketta.local app.dukketta.local northwind.dukketta.local
   ```
2. Start [dukketta-data-service](https://github.com/simoami/dukketta-data-service). The dev server proxies `/api` to `http://127.0.0.1:8080` (see `vite.config.js`).
3. Set the API URL in `env/.env.local` (`VITE_API_SERVER_URL`, `VITE_API_SERVER_BASE_PATH=/api/v1`).
4. Install and start:
   ```
   yarn install
   yarn start
   ```
   Then open https://app.dukketta.local:3000.

Other commands: `yarn build:prod` (production build), `yarn test` (lint and Jest), `yarn lint`. A `Dockerfile` builds the app and serves it with nginx.

## Repositories

| Repo | Role |
| --- | --- |
| [dukketta-ui](https://github.com/simoami/dukketta-ui) | React front end: projects, model editors, report views |
| [dukketta-data-service](https://github.com/simoami/dukketta-data-service) | Core API (Node, TypeScript, Fastify, Postgres): tenants, auth, projects, statements |
| [dukketta-reporting-service](https://github.com/simoami/dukketta-reporting-service) | Python calculation engine that turns models into financial statements |
| [dukketta-export-service](https://github.com/simoami/dukketta-export-service) | Python service that exports reports to Excel |
| [dukketta-api-server](https://github.com/simoami/dukketta-api-server) | First-generation API (LoopBack, MongoDB), replaced by data-service |
| [dukketta-api-testing](https://github.com/simoami/dukketta-api-testing) | Postman/Newman API test suites for the calculation engine |

```
browser -> dukketta-ui -> data-service (Postgres, Redis) -> reporting-service
                                                         -> export-service
```

## License

MIT. See [LICENSE](LICENSE).
