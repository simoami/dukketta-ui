# Dukketta UI

[![CircleCI](https://circleci.com/bb/dukketta/dukketta-ui/tree/develop.svg?style=svg&circle-token=***REMOVED***)](https://circleci.com/bb/dukketta/dukketta-ui/tree/develop)

Dukketta Front-End App, built with React.

# Setup

Add the following host entry to `/etc/hosts` or equivalent

```
127.0.0.1       dukketta.local www.dukketta.local app.dukketta.local northwind.dukketta.local dukketta.dukketta.local test.dukketta.local
```

Install the LTS version of node along with Yarn
To switch between node versions use the `n` tool. Example: `n lts` will install the LTS version of node

## Development

```
$ yarn install
$ yarn start

```

Then point your browser to https://app.dukketta.local:3000

## Building for production

```
$ yarn build
```

Clean the `build` folder and rebuilds the app for deployment

```
$ yarn build:debug
```

Builds the app into the 'build' folder without minification

## Run automated test suite

```
$ yarn test
```

## Run ESLint

```
$ yarn lint
```

## Analyze build

Analyze build by running and displaying a bundle audit report:

```
yarn analyze
```

## Material-UI Icons

You can import Material-UI SVG icons. Here's where to find a [list of them.](https://github.com/callemall/material-ui/tree/master/src/svg-icons)

## Author

Simo Moujami <smoujami@dukketta.com>
