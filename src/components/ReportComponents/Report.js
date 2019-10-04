import React from 'react'
import PropTypes from 'prop-types'
import { withStyles } from '@material-ui/core/styles'
import ReportHeaderRow from './ReportHeaderRow'
import { Provider } from './ReportConfigContext'

const styles = () => ({
  root: {
    overflow: 'auto',
  },
})

function Report ({
  classes,
  children,
  startPeriod,
  labels,
  currency = 'usd',
  columnWidth = 100,
  config,
}) {
  const settings = {
    columnWidth,
    startPeriod,
    currency,
    config,
  }
  return (
    <Provider value={settings}>
      <div className={classes.root}>
        <ReportHeaderRow labels={labels} />
        {children}
      </div>
    </Provider>
  )
}

Report.propTypes = {
  classes: PropTypes.object.isRequired,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  labels: PropTypes.arrayOf(PropTypes.string),
  startPeriod: PropTypes.instanceOf(Date),
  currency: PropTypes.oneOf(['usd', 'eur']),
  columnWidth: PropTypes.number,
  config: PropTypes.object.isRequired,
}

export default withStyles(styles)(Report)
