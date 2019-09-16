import React, { useState } from 'react'
import PropTypes from 'prop-types'
import Popover from '@material-ui/core/Popover'
import SettingsIcon from '@material-ui/icons/Settings'
import Grid from '@material-ui/core/Grid'
import Button from '@material-ui/core/Button'
import Switch from '@material-ui/core/Switch'
import List from '@material-ui/core/List'
import ListItem from '@material-ui/core/ListItem'
import ListItemSecondaryAction from '@material-ui/core/ListItemSecondaryAction'
import ListItemText from '@material-ui/core/ListItemText'
import Chip from '@material-ui/core/Chip'
import { makeStyles } from '@material-ui/styles'
import { withStyles } from '@material-ui/core/styles'

const chipGroupStyles = makeStyles(() => ({
  chipGroup: {
    '& > *': {
      border: 'none'
    },
    '& > *:not(:first-child)': {
      marginLeft: 4
    }
  }
}))

const ChipGroup = ({ options = [], size, onClick, value: v }) => {
  const classes = chipGroupStyles()
  return (
    <div className={classes.chipGroup} role="radiogroup">
      {options.map(({ name, value, ...other }) => (
        <Chip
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

const ReportFormattingOptions = () => {
  const formatOptions = [
    { name: 'Full', value: '', key: 1 },
    { name: 'Thousands', value: 'thousands', key: 2 },
    { name: 'Millions', value: 'millions', key: 3 }
  ]
  const negativeOptions = [
    { name: '-123.00', value: '', key: 1 },
    { name: '(123.00)', value: 'parens', key: 2 },
    { name: '(123.00)', value: 'parens-red', style: { color: 'red' }, key: 3 }
  ]

  const [unit, setUnit] = useState('')
  const [negative, setNegative] = useState('')
  const [hiddenZeros, setHiddenZeros] = useState(false)
  const [hiddenRows, setHiddenRows] = useState(false)

  return (
    <Grid container spacing={2} style={{ maxWidth: 300 }}>
      <Grid item xs={12}>
        <List>
          <ListItem style={{ display: 'block' }}>
            <ListItemText primary="Display numbers in" />
            <ChipGroup
              size="small"
              value={unit}
              options={formatOptions}
              aria-label="display unit"
              onClick={(e, v) => setUnit(v)}
            />
          </ListItem>
          <ListItem style={{ display: 'block' }}>
            <ListItemText primary="Show negative numbers as" />
            <ChipGroup
              size="small"
              value={negative}
              options={negativeOptions}
              aria-label="negative sign"
              onClick={(e, v) => setNegative(v)}
            />
          </ListItem>
          <ListItem>
            <ListItemText primary="Hide zero values" />
            <ListItemSecondaryAction>
              <Switch
                edge="end"
                onChange={(e, v) => setHiddenZeros(v)}
                checked={hiddenZeros}
                inputProps={{
                  'aria-labelledby': 'switch-list-label-bluetooth'
                }}
              />
            </ListItemSecondaryAction>
          </ListItem>
          <ListItem>
            <ListItemText primary="Hide empty rows" />
            <ListItemSecondaryAction>
              <Switch
                edge="end"
                onChange={(e, v) => setHiddenRows(v)}
                checked={hiddenRows}
                inputProps={{
                  'aria-labelledby': 'switch-list-label-bluetooth'
                }}
              />
            </ListItemSecondaryAction>
          </ListItem>
        </List>
      </Grid>
    </Grid>
  )
}

const styles = theme => ({
  popoverContent: {
    padding: theme.spacing(1)
  },
  btnSpan: {
    marginLeft: theme.spacing(1)
  }
})

const ReportConfigurePopover = ({
  classes,
  anchorOrigin = {
    vertical: 'bottom',
    horizontal: 'center'
  },
  transformOrigin = {
    vertical: 'top',
    horizontal: 'center'
  },
  label = true
}) => {
  const [anchorEl, setAnchorEl] = useState(null)

  const handleClick = e => setAnchorEl(e.currentTarget)
  const handleClose = () => setAnchorEl(null)
  const open = Boolean(anchorEl)
  const id = open ? 'configure-popover' : undefined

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
          <ReportFormattingOptions />
          <Grid container justify="flex-end">
            <Button onClick={() => handleClose()}>Close</Button>
            <Button onClick={() => {}}>Run</Button>
          </Grid>
        </div>
      </Popover>
    </>
  )
}

ReportConfigurePopover.propTypes = {
  classes: PropTypes.object.isRequired,
  anchorOrigin: PropTypes.object,
  transformOrigin: PropTypes.object,
  label: PropTypes.bool
}

export default withStyles(styles)(ReportConfigurePopover)
