import React, { useCallback } from 'react'
import PropTypes from 'prop-types'
import { withStyles } from '@material-ui/core/styles'
import HelpIcon from 'components/HelpIcon'
import { Consumer } from './ReportConfigContext'
import Cell from './Cell'
import Row from './Row'

const styles = theme => ({
  th: {
    display: 'table-header-group',
  },
  column: {
    fontWeight: theme.typography.fontWeightRegular,
    fontSize: theme.typography.caption.fontSize,
    lineHeight: 1.4,
  },
})

const ReportHeaderRow = ({
  classes,
  title,
  description,
  labels = [],
  titleWidth = 250,
}) => {
  const getCells = useCallback(
    config => {
      const cells = labels.map((label, index) => (
        <Cell
          key={`data-cell-${index}`}
          className={classes.column}
          variant="numeric"
          align="center"
          width={config.columnWidth}
        >
          {label}
        </Cell>
      ))
      return cells
    },
    [classes, labels]
  )

  return (
    <Consumer>
      {config => (
        <div className={classes.th}>
          <Row>
            <Cell variant="title" noShadow width={titleWidth}>
              <span>{title}&nbsp;</span>
              {description && <HelpIcon text={description} />}
            </Cell>
            {getCells(config)}
          </Row>
        </div>
      )}
    </Consumer>
  )
}

ReportHeaderRow.propTypes = {
  classes: PropTypes.object.isRequired,
  title: PropTypes.string,
  titleWidth: PropTypes.number,
  description: PropTypes.string,
  labels: PropTypes.arrayOf(PropTypes.string),
}

export default withStyles(styles)(ReportHeaderRow)
