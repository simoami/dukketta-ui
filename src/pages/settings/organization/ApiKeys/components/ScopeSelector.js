import React from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { FormControlLabel, Checkbox, Grid, Typography, makeStyles, withStyles } from '@material-ui/core'
import { FieldArray, Field } from 'formik'
import MuiExpansionPanel from '@material-ui/core/ExpansionPanel'
import MuiExpansionPanelSummary from '@material-ui/core/ExpansionPanelSummary'
import MuiExpansionPanelDetails from '@material-ui/core/ExpansionPanelDetails'
import ExpandMoreIcon from '@material-ui/icons/ExpandMore'

const ExpansionPanel = withStyles(theme => ({
  root: {
    // border: '1px solid rgba(0, 0, 0, .125)',
    boxShadow: 'none',
    '&:before': {
      display: 'none',
    },
    '&$expanded': {
      margin: 'auto',
    },
  },
  expanded: {},
}))(MuiExpansionPanel)

const ExpansionPanelSummary = withStyles(theme => ({
  root: {
    // backgroundColor: 'rgba(0, 0, 0, .03)',
    // borderBottom: `1px solid ${theme.palette.divider}`,
    marginBottom: -1,
    minHeight: 56,
    '&$expanded': {
      minHeight: 48,
    },
  },
  content: {
    '&$expanded': {
      margin: theme.spacing(1, 0),
    },
  },
  expanded: {},
}))(MuiExpansionPanelSummary)

const ExpansionPanelDetails = withStyles((theme) => ({
  root: {
    padding: theme.spacing(2),
  },
}))(MuiExpansionPanelDetails)

const useStyles = makeStyles(theme => ({
  root: {
    borderBottom: `1px solid ${theme.palette.divider}`,
    '&:last-child': {
      borderBottom: 0,
    },
  },
  check: {
    padding: theme.spacing(0.5, 1, 0.5, 0.5),
    borderRadius: 3,
    margin: 0,
    display: 'flex',
  },
  checked: {
    background: '#e5f1ee',
  },
}))

const scopeCategories = [
  {
    id: 'organization',
    name: 'Organization',
    scopes: [
      { id: 'org:read', name: 'Read organization details' },
      { id: 'org:update', name: 'Update organization details' },
      { id: 'org:delete', name: 'Delete organization' },
    ],
  },
  {
    id: 'memberships',
    name: 'Memberships',
    scopes: [
      { id: 'org:membership:read', name: 'Read memberships' },
      { id: 'org:membership:create', name: 'Create memberships' },
      { id: 'org:membership:update', name: 'Update memberships' },
      { id: 'org:membership:delete', name: 'Delete memberships' },
    ],
  },
  {
    id: 'api-keys',
    name: 'API Keys',
    scopes: [
      { id: 'org:api-key:read', name: 'Read API keys' },
      { id: 'org:api-key:create', name: 'Create API keys' },
      { id: 'org:api-key:update', name: 'Update API keys' },
      { id: 'org:api-key:delete', name: 'Delete API keys' },
      { id: 'org:api-key-logs:read', name: 'Read API logs' },
    ],
  },
  {
    id: 'projects',
    name: 'Projects',
    scopes: [
      { id: 'projects:create', name: 'Create projects' },
      { id: 'projects:read', name: 'Read projects' },
      { id: 'projects:update', name: 'Update projects' },
      { id: 'projects:delete', name: 'Delete projects' },
      { id: 'projects:export', name: 'Share & Export projects' },
      { id: 'projects:transfer', name: 'Transfer projects' },
    ],
  },
  {
    id: 'reports',
    name: 'Reports',
    scopes: [
      { id: 'reports:read', name: 'Read reports' },
      { id: 'projects:export', name: 'Share & Export reports' },
    ],
  },
]

const validate = (values) => {
  const errors = {}
  !values.scopes.length && (errors.scopes = 'Must select at least one permission')
  return errors
}

const ScopeSelector = ({ values, expanded }) => {
  const classes = useStyles()
  return scopeCategories.map((category, index) => (
    <ExpansionPanel key={`scope-category-${category.id}`} square defaultExpanded={!index || expanded} className={classes.root}>
      <ExpansionPanelSummary
        expandIcon={<ExpandMoreIcon />}
      >
        <Typography>{category.name}</Typography>
      </ExpansionPanelSummary>
      <ExpansionPanelDetails>
        <Grid container spacing={1}>
          <FieldArray name="scopes" validate={validate}>
            {({ push, remove }) => (
              <>
                {
                  category.scopes.map((scope) => (
                    <Grid key={`category-scope-${scope.id}`} item xs={6}>
                      <Field name="scopes">
                        {props => (
                          <FormControlLabel
                            className={cn(classes.check, { [classes.checked]: values.scopes.includes(scope.id) })}
                            value={scope.id}
                            control={
                              <Checkbox
                                // {...fieldToCheckbox(props)}
                                checked={values.scopes.includes(scope.id)}
                                onChange={e => {
                                  if (e.target.checked) push(scope.id)
                                  else {
                                    const idx = values.scopes.indexOf(scope.id)
                                    idx > -1 && remove(idx)
                                  }
                                }}
                              />
                            }
                            label={<Typography variant="body2">{scope.name}</Typography>}
                          />
                        )}
                      </Field>
                    </Grid>
                  ))
                }
              </>
            )}
          </FieldArray>
        </Grid>
      </ExpansionPanelDetails>
    </ExpansionPanel>
  ))
}

ScopeSelector.propTypes = {
  values: PropTypes.object.isRequired,
  expanded: PropTypes.bool,
}

export default ScopeSelector
