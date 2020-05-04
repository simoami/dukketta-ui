import React, { useCallback } from 'react'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core/styles'
import classnames from 'classnames'
import HelpIcon from 'components/HelpIcon'
import FormattedNumeral from 'components/FormattedNumeral'
import { useReportConfig } from './ReportConfigContext'
import Row from './Row'
import Cell from './Cell'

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
    ...theme.typography.number,
    display: 'inline-block',
    textAlign: 'center',
    minWidth: 70,
    fontWeight: theme.typography.fontWeightRegular,
    color: theme.palette.common.white,
  },
}))

const GroupTotalRow = ({ data = [], cellClass, title, description, titleWidth = 250 }) => {
  const classes = useStyles()
  const { config, columnWidth } = useReportConfig()
  const getCells = useCallback(() => {
    return data.map((value, index) => (
      <Cell
        key={`data-cell-${index}`}
        variant="numeric"
        align="center"
        className={classnames(
          classes.column,
          typeof cellClass === 'function' ? cellClass(index) : ''
        )}
        style={{
          width: columnWidth,
        }}
      >
        <FormattedNumeral value={value} settings={config} />
      </Cell>
    ))
  }, [cellClass, classes, columnWidth, data, config])

  return (
    <Row className={classes.row} interactive>
      <div className={classes.content}>
        <Cell
          variant="title"
          width={titleWidth}
        >
          <span>{title}</span>
          {description && <HelpIcon text={description} />}
        </Cell>
        {getCells()}
      </div>
    </Row>
  )
}

GroupTotalRow.propTypes = {
  title: PropTypes.string.isRequired,
  titleWidth: PropTypes.number,
  description: PropTypes.string,
  data: PropTypes.arrayOf(PropTypes.number),
}

export default GroupTotalRow
