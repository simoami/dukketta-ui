import React, { useCallback } from 'react'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core/styles'
import Typography from '@material-ui/core/Typography'
import Divider from '@material-ui/core/Divider'

const useStyles = makeStyles(theme => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    paddingTop: theme.spacing(3),
    paddingBottom: theme.spacing(2),
  },
  title: {
    marginBottom: theme.spacing(2),
  },
  subtitle: {
    fontWeight: theme.typography.fontWeightRegular,
    textTransform: 'uppercase',
  },
  meta: {
    color: theme.palette.text.secondary,
  },
  divider: {
    marginTop: theme.spacing(2),
    width: '15%',
    height: 2,
  },
}))

const alignment = {
  left: 'flex-start',
  center: 'center',
  right: 'flex-end',
}

function ReportHeader({ title, subtitle, meta, noDivider = false, align = 'center', currency = 'usd', config }) {
  const classes = useStyles()
  const getScalingMessage = useCallback(() => {
    const displayCurrency = currency && currency.toUpperCase()
    switch (config.displayNumbersIn) {
      case 'millions':
        return `(amounts in millions, ${displayCurrency})`
      case 'thousands':
        return `(amounts in thousands, ${displayCurrency})`
      default:
        return `(${displayCurrency})`
    }
  }, [config, currency])

  return (
    <div className={classes.root} style={{ alignItems: alignment[align] }}>
      {title && (
        <Typography className={classes.title} variant="h5">
          {title}
        </Typography>
      )}
      {subtitle && (
        <Typography className={classes.subtitle} variant="body1">
          {subtitle}
        </Typography>
      )}
      {meta && (
        <Typography className={classes.meta} variant="caption">
          {meta} {getScalingMessage()}
        </Typography>
      )}

      {noDivider !== true && align === 'center' && (
        <Divider className={classes.divider} />
      )}
    </div>
  )
}

ReportHeader.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string,
  noDivider: PropTypes.bool,
  align: PropTypes.oneOf(['left', 'center', 'right']),
  config: PropTypes.object.isRequired,
  currency: PropTypes.string,
}

export default ReportHeader
