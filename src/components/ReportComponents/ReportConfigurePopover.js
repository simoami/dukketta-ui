import React, { useState } from 'react'
import PropTypes from 'prop-types'
import Popover from '@material-ui/core/Popover'
import SettingsIcon from '@material-ui/icons/Settings'
import Grid from '@material-ui/core/Grid'
import Button from '@material-ui/core/Button'
import Switch from 'components/Switch'
import List from '@material-ui/core/List'
import ListItem from '@material-ui/core/ListItem'
import ListItemSecondaryAction from '@material-ui/core/ListItemSecondaryAction'
import ListItemText from '@material-ui/core/ListItemText'
import Chip from '@material-ui/core/Chip'
import { makeStyles } from '@material-ui/styles'
import { inject } from 'mobx-react'
import { compose } from 'recompose'
import { withRouter } from 'react-router-dom'

const useStyles = makeStyles(theme => ({
  chipGroup: {
    '& > *': {
      border: 'none',
    },
    '& > *:not(:first-child)': {
      marginLeft: 4,
    },
  },
  popoverContent: {
    padding: theme.spacing(1),
  },
  btnSpan: {
    marginLeft: theme.spacing(1),
  },
}))

const ChipGroup = ({ options = [], size, onClick, value: v }) => {
  const classes = useStyles()
  return (
    <div className={classes.chipGroup} role="radiogroup">
      {options.map(({ name, value, ...other }, index) => (
        <Chip
          key={`option-${value}-${index}`}
          size={size}
          variant={value === v ? 'default' : 'outlined'}
          color={value === v ? 'primary' : 'default'}
          label={name}
          onClick={e => onClick(e, value)}
          aria-checked={value === v}
          {...other}
        />
      ))}
    </div>
  )
}

export const formatOptions = [
  { name: 'Full', value: 'full', key: 1 },
  { name: 'Thousands', value: 'thousands', key: 2 },
  { name: 'Millions', value: 'millions', key: 3 },
]
export const negativeOptions = [
  { name: '-123.00', value: 'symbol', key: 1 },
  { name: '(123.00)', value: 'parens', key: 2 },
  { name: '(123.00)', value: 'parens-red', style: { color: 'red' }, key: 3 },
]

const ReportFormattingOptions = ({ config, setConfig }) => {
  return (
    <Grid container spacing={2} style={{ maxWidth: 300 }}>
      <Grid item xs={12}>
        <List>
          <ListItem style={{ display: 'block' }}>
            <ListItemText primary="Display numbers in" />
            <ChipGroup
              size="small"
              value={config.displayNumbersIn}
              options={formatOptions}
              aria-label="display unit"
              onClick={(e, v) =>
                setConfig({
                  ...config,
                  displayNumbersIn: v,
                })}
            />
          </ListItem>
          <ListItem style={{ display: 'block' }}>
            <ListItemText primary="Show negative numbers as" />
            <ChipGroup
              size="small"
              value={config.showNegativeNumbersAs}
              options={negativeOptions}
              aria-label="negative sign"
              onClick={(e, v) =>
                setConfig({
                  ...config,
                  showNegativeNumbersAs: v,
                })}
            />
          </ListItem>
          <ListItem>
            <ListItemText id="hide-zeroes" primary="Hide zero values" />
            <ListItemSecondaryAction>
              <Switch
                edge="end"
                onChange={(e, v) =>
                  setConfig({
                    ...config,
                    hideZeroValues: v,
                  })}
                checked={config.hideZeroValues}
                inputProps={{
                  'aria-labelledby': 'hide-zeroes',
                }}
              />
            </ListItemSecondaryAction>
          </ListItem>
          <ListItem>
            <ListItemText primary="Hide empty rows" />
            <ListItemSecondaryAction>
              <Switch
                edge="end"
                onChange={(e, v) =>
                  setConfig({
                    ...config,
                    hideEmptyRows: v,
                  })}
                checked={config.hideEmptyRows}
                inputProps={{
                  'aria-labelledby': 'switch-list-label-bluetooth',
                }}
              />
            </ListItemSecondaryAction>
          </ListItem>
        </List>
      </Grid>
    </Grid>
  )
}

const ReportConfigurePopover = ({
  anchorOrigin = {
    vertical: 'bottom',
    horizontal: 'center',
  },
  transformOrigin = {
    vertical: 'top',
    horizontal: 'center',
  },
  label = true,
  config,
  setConfig,
  history,
  match,
  runButton = true,
}) => {
  const [anchorEl, setAnchorEl] = useState(null)

  const handleClick = e => setAnchorEl(e.currentTarget)
  const handleClose = () => setAnchorEl(null)
  const open = Boolean(anchorEl)
  const id = open ? 'configure-popover' : undefined
  const classes = useStyles()

  return (
    <>
      <Button
        color="secondary"
        aria-describedby={id}
        onClick={e => handleClick(e)}
      >
        <SettingsIcon />
        {label && <span className={classes.btnSpan}>Configure</span>}
      </Button>
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={() => handleClose()}
        anchorOrigin={anchorOrigin}
        transformOrigin={transformOrigin}
      >
        <div className={classes.popoverContent}>
          <ReportFormattingOptions config={config} setConfig={setConfig} />
          <Grid container justify="flex-end">
            <Button onClick={() => handleClose()}>Close</Button>
            {runButton && (
              <Button onClick={() => history.push(`${match.url}/report/pl`)}>
                Run
              </Button>
            )}
          </Grid>
        </div>
      </Popover>
    </>
  )
}

ReportConfigurePopover.propTypes = {
  anchorOrigin: PropTypes.object,
  transformOrigin: PropTypes.object,
  label: PropTypes.bool,
  runButton: PropTypes.bool,
}

const mapStateToProps = stores => ({
  config: stores.reportStore.config,
  setConfig: stores.reportStore.setConfig,
})

export default compose(
  withRouter,
  inject(mapStateToProps)
)(ReportConfigurePopover)
