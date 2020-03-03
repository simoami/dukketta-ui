import React, { useCallback } from 'react'
import PropTypes from 'prop-types'
import { withStyles } from '@material-ui/core/styles'
import Typography from '@material-ui/core/Typography'
import Divider from '@material-ui/core/Divider'
import HelpIcon from 'components/HelpIcon'
import { Consumer } from './ReportConfigContext'

const styles = theme => ({
  root: {
    display: 'table',
  },
  content: {
    paddingTop: theme.spacing(1 / 2),
    paddingBottom: theme.spacing(1 / 2),
    paddingLeft: theme.spacing(1),
    paddingRight: theme.spacing(1),
    whiteSpace: 'nowrap',
  },
  title: {
    fontWeight: theme.typography.fontWeightRegular,
    display: 'inline',
    verticalAlign: 'middle',
  },
  titleColumn: {
    display: 'inline-block',
    boxSizing: 'border-box',
    paddingLeft: theme.spacing(1),
    width: '80%',
  },
  column: {
    display: 'inline-block',
    textAlign: 'center',
    fontWeight: theme.typography.fontWeightRegular,
    fontSize: theme.typography.caption.fontSize,
    minWidth: 70,
  },
})

const ReportHeaderRow = ({
  classes,
  title,
  description,
  labels = [],
  titleWidth,
}) => {
  const getCells = useCallback(
    config => {
      const cells = labels.map((label, index) => (
        <div
          key={`data-cell-${index}`}
          className={classes.column}
          style={{
            width: config.columnWidth,
          }}
        >
          {label}
        </div>
      ))
      return cells
    },
    [classes.column, labels]
  )

  return (
    <Consumer>
      {config => (
        <div className={classes.root}>
          <div className={classes.content}>
            <div className={classes.titleColumn} style={{ width: titleWidth }}>
              <Typography variant="body1" className={classes.title}>
                {title}
              </Typography>
              {description && <HelpIcon text={description} />}
            </div>
            {getCells(config)}
          </div>
          <Divider />
        </div>
      )}
    </Consumer>
  )
}

ReportHeaderRow.propTypes = {
  classes: PropTypes.object.isRequired,
  // children: PropTypes.oneOfType([
  //   PropTypes.arrayOf(PropTypes.node),
  //   PropTypes.node,
  // ]),
  title: PropTypes.string,
  titleWidth: PropTypes.number,
  description: PropTypes.string,
  labels: PropTypes.arrayOf(PropTypes.string),
}

ReportHeaderRow.defaultProps = {
  titleWidth: 200,
  columns: 0,
}

export default withStyles(styles)(ReportHeaderRow)
