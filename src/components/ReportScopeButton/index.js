import React, { useState } from 'react'
import classNames from 'classnames'
// import { FormattedMessage } from 'react-intl';
import { makeStyles } from '@material-ui/core/styles'
import Chip from '@material-ui/core/Chip'
import ExpandMoreIcon from '@material-ui/icons/ExpandMore'
import PropTypes from 'prop-types'
import Fade from '@material-ui/core/Fade'
import Popover from '@material-ui/core/Popover'
import Typography from '@material-ui/core/Typography'
import Divider from '@material-ui/core/Divider'

const useStyles = makeStyles(theme => ({
  root: {
    '&.active': {
      background: theme.palette.primary.main[500],
      color: theme.palette.common.white,
      '& svg': {
        fill: theme.palette.common.white,
      },
    },
  },
  container: {
    margin: theme.spacing(1, 0),
    minWidth: 100,
  },
  options: {
    overflow: 'auto',
    maxHeight: 300,
  },
  button: {
    display: 'flex',
    border: 0,
    margin: theme.spacing(0.5, 2),
  },
  label: {
    lineHeight: '32px',
    padding: theme.spacing(0, 1),
  },
  divider: {
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(1),
  },
}))

const ReportScopeButton = ({ className, value, values = [], onChange }) => {
  const classes = useStyles()

  const [anchorEl, setAnchorEl] = useState(null)

  const onClick = event => setAnchorEl(event.currentTarget)

  const onClose = () => setAnchorEl(null)

  const onChangeFn = period => () => {
    onClose()
    onChange && onChange(period)
  }

  const selected = values.find(v => v.id === value)

  return (
    <>
      <Chip
        label={selected ? selected.name : 'Entire Project'}
        variant={anchorEl ? 'default' : 'outlined'}
        color={anchorEl ? 'primary' : 'default'}
        className={classNames(classes.root, { active: anchorEl }, className)}
        deleteIcon={<ExpandMoreIcon />}
        onClick={onClick}
        onDelete={onClick}
      />
      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={onClose}
        anchorOrigin={{ horizontal: 'left', vertical: 'bottom' }}
        transformOrigin={{ horizontal: 'left', vertical: 'top' }}
        TransitionComponent={Fade}
      >
        <div className={classes.container}>
          <Typography variant="caption" className={classes.label}>
            Select Scope
          </Typography>
          <div className={classes.options}>
            <Chip
              label="Entire Project"
              className={classes.button}
              variant={!selected ? 'default' : 'outlined'}
              color={!selected ? 'primary' : 'default'}
              size="small"
              onClick={onChangeFn(null)}
            />
            <Divider className={classes.divider} />
            {values.map((data, index) => {
              if (data.value === '--') {
                return (
                  <Divider
                    key={`period-button-${index}`}
                    className={classes.divider}
                  />
                )
              }
              const selected = data.id === value
              return (
                <Chip
                  key={`period-button-${index}`}
                  label={data.name}
                  className={classes.button}
                  variant={selected ? 'default' : 'outlined'}
                  color={selected ? 'primary' : 'default'}
                  size="small"
                  onClick={onChangeFn(data.id)}
                />
              )
            })}
          </div>
        </div>
      </Popover>
    </>
  )
}

ReportScopeButton.propTypes = {
  className: PropTypes.string,
  // label: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  values: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
      name: PropTypes.string,
    }),
  ),
  // onClose: PropTypes.func,
  onChange: PropTypes.func,
}

export default ReportScopeButton
