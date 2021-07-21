import React, { useState, useCallback } from 'react'
import PropTypes from 'prop-types'
import Popover from '@material-ui/core/Popover'
import SettingsIcon from '@material-ui/icons/Tune'
import Grid from '@material-ui/core/Grid'
import Button from '@material-ui/core/Button'
import IconButton from '@material-ui/core/IconButton'
import Switch from 'components/Switch'
import List from '@material-ui/core/List'
import ListItem from '@material-ui/core/ListItem'
import ListItemSecondaryAction from '@material-ui/core/ListItemSecondaryAction'
import ListItemText from '@material-ui/core/ListItemText'
import Chip from '@material-ui/core/Chip'
import { makeStyles } from '@material-ui/core/styles'
import { inject } from 'mobx-react'
import { compose } from 'recompose'
import { Typography } from '@material-ui/core'

const useStyles = makeStyles(theme => ({
  chipGroup: {
    borderRadius: 16,
    overflow: 'hidden',
    display: 'inline-block',
    '& > *': {
      border: 'none',
      borderRadius: 0,
    },
    '& > *:not(:first-child)': {
      // marginLeft: 4,
    },
    '& > *:first-child': {
      paddingLeft: theme.spacing(0.5),
    },
    '& > *:last-child': {
      paddingRight: theme.spacing(0.5),
    },
  },
  popoverContent: {
    minWidth: 300,
    padding: theme.spacing(0, 1, 1, 1),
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
          // variant={value === v ? 'default' : 'outlined'}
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

const ReportFormattingOptions = ({ noHideRows, config, setConfig }) => {
  return (
    <List>
      <ListItem divider style={{ display: 'block' }}>
        <ListItemText primary={<Typography variant="caption">Display numbers in</Typography>} />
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
      <ListItem divider style={{ display: 'block' }}>
        <ListItemText primary={<Typography variant="caption">Show negative numbers as</Typography>} />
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
      <ListItem divider>
        <ListItemText id="hide-zeroes" primary={<Typography variant="body2">Hide zero values</Typography>} />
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
      {noHideRows
        ? null
        : (
          <ListItem>
            <ListItemText id="hide-empty-rows" primary={<Typography variant="body2">Hide empty accounts</Typography>} />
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
                  'aria-labelledby': 'hide-empty-rows',
                }}
              />
            </ListItemSecondaryAction>
          </ListItem>
        )}
    </List>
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
  icon,
  config,
  setConfig,
  match,
  onRunHref,
  noHideRows,
  ...props
}) => {
  const [anchorEl, setAnchorEl] = useState(null)

  const classes = useStyles()
  const handleOpenMenu = useCallback(e => setAnchorEl(e.currentTarget), [])
  const handleClose = useCallback(() => setAnchorEl(null), [])
  const open = Boolean(anchorEl)
  const id = open ? 'configure-report-button' : undefined

  return (
    <>
      {!icon
        ? (
          <Button
            id={id}
            onClick={handleOpenMenu}
            {...props}
          >
            Configure
          </Button>
        )
        : (
          <IconButton
            id={id}
            aria-label="Configure Report"
            onClick={handleOpenMenu}
            {...props}
          >
            <SettingsIcon />
          </IconButton>
        )}
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={() => handleClose()}
        anchorOrigin={anchorOrigin}
        transformOrigin={transformOrigin}
        aria-labelledby={id}
      >
        <div className={classes.popoverContent}>
          <ReportFormattingOptions noHideRows={noHideRows} config={config} setConfig={setConfig} />
          <Grid container justify="flex-end">
            <Button onClick={handleClose}>Close</Button>
            {onRunHref && (
              <Button href={onRunHref}>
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
  icon: PropTypes.bool,
  onRunHref: PropTypes.string,
  noHideRows: PropTypes.bool,
}

const mapStateToProps = stores => ({
  config: stores.reportStore.config,
  setConfig: stores.reportStore.setConfig,
})

export default compose(
  inject(mapStateToProps),
)(ReportConfigurePopover)
