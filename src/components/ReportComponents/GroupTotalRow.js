import React, { useCallback } from 'react'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core/styles'
import classnames from 'classnames'
import Typography from '@material-ui/core/Typography'
import HelpIcon from 'components/HelpIcon'
import FormattedNumeral from 'components/FormattedNumeral'
import { useReportConfig } from './ReportConfigContext'

const useStyles = makeStyles(theme => ({
  root: {
    backgroundColor: theme.palette.primary.main,
    borderBottom: `1px solid ${theme.palette.primary.light}`,
    display: 'table',
  },
  content: {
    paddingTop: theme.spacing(1 / 2),
    paddingBottom: theme.spacing(1 / 2),
    paddingLeft: theme.spacing(1),
    paddingRight: theme.spacing(1),
    whiteSpace: 'nowrap',
    display: 'flex',
    alignItems: 'stretch',
  },
  title: {
    fontWeight: theme.typography.fontWeightRegular,
    color: theme.palette.common.white,
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    width: '100%',
    display: 'inline-block',
    verticalAlign: 'middle',
  },
  titleColumn: {
    display: 'inline-block',
    boxSizing: 'border-box',
    paddingLeft: theme.spacing(1),
  },
  column: {
    display: 'inline-block',
    textAlign: 'center',
    minWidth: 70,
    fontWeight: theme.typography.fontWeightRegular,
    fontSize: theme.typography.body2.fontSize,
    color: theme.palette.common.white,
  },
}))

const GroupTotalRow = ({ data, cellClass, title, description, titleWidth }) => {
  const classes = useStyles()
  const config = useReportConfig()
  const getCells = useCallback((settings) => {
    return data.map((value, index) => (
      <div
        key={`data-cell-${index}`}
        className={classnames(
          classes.column,
          typeof cellClass === 'function' ? cellClass(index) : ''
        )}
        style={{
          width: settings.columnWidth,
        }}
      >
        <FormattedNumeral value={value} settings={settings.config} />
      </div>
    ))
  }, [cellClass, classes, data])

  return (
    <div className={classes.root}>
      <div className={classes.content}>
        <div
          className={classes.titleColumn}
          style={{ width: titleWidth }}
        >
          <Typography variant="body2" className={classes.title}>
            {title}
          </Typography>
          {description && <HelpIcon text={description} />}
        </div>
        {getCells(config)}
      </div>
    </div>
  )
}

GroupTotalRow.propTypes = {
  // children: PropTypes.oneOfType([
  //   PropTypes.arrayOf(PropTypes.node),
  //   PropTypes.node,
  // ]),
  title: PropTypes.string.isRequired,
  titleWidth: PropTypes.number,
  description: PropTypes.string,
  data: PropTypes.arrayOf(PropTypes.number),
}

GroupTotalRow.defaultProps = {
  titleWidth: 200,
  data: [],
}

export default GroupTotalRow
