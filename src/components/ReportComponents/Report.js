import React from 'react'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core/styles'
import { ReportConfigContext } from 'core/contexts/ReportConfigContext'
import ReportHeaderRow from './ReportHeaderRow'

const useStyles = makeStyles(theme => ({
  relativeWrapper: {
    position: 'relative',
  },
  scrollContainer: {
    overflowX: 'auto',
    whiteSpace: 'nowrap',
  },
  table: {
    display: 'inline-table',
    borderColor: '#e0e4e9',
    border: 0,
  },
  headerRow: {
    height: 30,
  },
  rightShadow: {
    zIndex: 2,
    width: theme.spacing(1),
    position: 'absolute',
    pointerEvents: 'none',
    right: 0,
    bottom: 0,
    top: 30,
    background: 'linear-gradient(-90deg,rgba(171,181,186,.1),transparent)',
    borderRight: '1px solid rgba(171,181,186,.4)',
  },
  leftBorder: {
    zIndex: 2,
    width: 1,
    position: 'absolute',
    pointerEvents: 'none',
    left: 0,
    bottom: 0,
    top: 30,
    backgroundColor: 'rgba(171,181,186,.4)',
  },

}))

function Report({
  children,
  startPeriod,
  labels,
  currency = 'usd',
  columnWidth = 100,
  config,
}) {
  const classes = useStyles()
  const settings = {
    columnWidth,
    startPeriod,
    currency,
    config,
  }

  return (
    <ReportConfigContext.Provider value={settings}>
      <div className={classes.relativeWrapper}>
        <div className={classes.scrollContainer}>
          <div className={classes.table}>
            <ReportHeaderRow className={classes.headerRow} labels={labels} />
            {children}
          </div>
          <div className={classes.leftBorder} />
          <div className={classes.rightShadow} />
        </div>
      </div>
    </ReportConfigContext.Provider>
  )
}

Report.propTypes = {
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

export default Report
