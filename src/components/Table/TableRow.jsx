import React from 'react'
import PropTypes from 'prop-types'
import compose from '@shopify/react-compose'
import { makeStyles } from '@material-ui/core/styles'
import { injectIntl } from 'react-intl'
import classnames from 'classnames'
import { lighten } from '@material-ui/core/styles/colorManipulator'
import { isColPinnedToSide, getColumn } from './utils/ColumnUtils'
import TableCell from './TableCell'

const useStyles = makeStyles((theme) => ({
  bodyRow: {
    // display: 'flex',
    boxSizing: 'border-box',
    transition: 'background-color 0.1s',
    minWidth: '100%',
  },
  focusRow: {
    backgroundColor: lighten(theme.standards.colors.gray[200], 0.4),
  },
  selectedRow: {
    backgroundColor: theme.palette.primary.main.light,
  },
}))

const cellMetaDataShape = {
  selected: PropTypes.object.isRequired,
  onCellClick: PropTypes.func.isRequired,
  onCellDoubleClick: PropTypes.func.isRequired,
  onCommit: PropTypes.func.isRequired,
  onCommitCancel: PropTypes.func.isRequired,
  getCellActions: PropTypes.func,
}

const TableRow = React.forwardRef(
  (
    {
      columns,
      height,
      cellMetaData,
      cellRenderer: CellRenderer,
      idx,
      row,
      pinned,
      hasFocus,
      isSelected,
      isScrolling,
      extraClasses,
      focusRow,
      selectedRow,
      onFocusRow,
    },
    ref,
  ) => {
    const classes = useStyles()
    const getSelectedColumn = () => {
      if (cellMetaData) {
        const selected = cellMetaData.selected
        if (selected && selected.idx) {
          return getColumn(columns, selected.idx)
        }
      }
    }

    const getKnownDivProps = () => {
      return { height }
    }

    const getCell = (column, i, selectedColumn, isLastCell) => {
      const { key, cellRenderer } = column
      const baseCellProps = {
        key: `${key}-${idx}`,
        idx: i,
        absoluteIdx: columns.indexOf(column),
        rowIdx: idx,
        height,
        column,
        cellMetaData,
      }

      const cellProps = {
        // ref: node => (this[key] = node),
        value: getCellValue(key || i),
        rowData: row,
        isRowSelected: isSelected,
        selectedColumn,
        isLastCell,
        cellRenderer,
        isScrolling: isScrolling,
      }

      return <CellRenderer {...baseCellProps} {...cellProps} />
    }

    const getCells = () => {
      const cells = []
      if (columns) {
        const selectedColumn = getSelectedColumn()
        columns
          .filter((c) => isColPinnedToSide(c, pinned) && !c.hide)
          .forEach((column, i, total) => {
            const isLast = i === total.length - 1
            if (isLast) {
              column.isLastColumn = true
            }
            const cell = getCell(column, i, selectedColumn, isLast)
            cells.push(cell)
          })
      }
      return cells
    }

    const getTotalWidth = () => {
      let width = 0
      if (columns) {
        columns
          .filter((c) => isColPinnedToSide(c, pinned) && !c.hide)
          .forEach((column) => {
            width = width + column.width
          })
      }
      return width
    }

    const getCellValue = (key) => {
      let val
      if (key === 'select-row') {
        return isSelected
      } else if (typeof row.get === 'function') {
        val = row.get(key)
      } else {
        val = row[key]
      }
      return val
    }

    const className = classnames({
      [classes.bodyRow]: true,
      'table-row-even': idx % 2 === 0,
      'table-row-odd': idx % 2 === 1,
      [extraClasses]: !!extraClasses,
      [focusRow]: hasFocus,
      [selectedRow]: isSelected,
    })

    const cells = getCells()

    const style = {
      width: getTotalWidth(),
      height,
      // contain: 'layout'
    }

    const events = {
      onMouseOver: onFocusRow({ row: idx }),
      onMouseOut: onFocusRow({ row: -1 }),
    }

    return (
      <div {...getKnownDivProps()} className={className} {...events} style={style} ref={ref}>
        {React.isValidElement(row) ? row : cells}
      </div>
    )
  },
)

TableRow.propTypes = {
  height: PropTypes.number.isRequired,
  columns: PropTypes.oneOfType([PropTypes.object, PropTypes.array]).isRequired,
  row: PropTypes.any.isRequired,
  cellRenderer: PropTypes.oneOfType([PropTypes.func, PropTypes.object]),
  cellMetaData: PropTypes.shape(cellMetaDataShape),
  isSelected: PropTypes.bool,
  hasFocus: PropTypes.bool,
  idx: PropTypes.number.isRequired,
  expandedRows: PropTypes.arrayOf(PropTypes.object),
  extraClasses: PropTypes.string,
  forceUpdate: PropTypes.bool,
  isRowHovered: PropTypes.bool,
  pinned: PropTypes.oneOf(['left', 'right', false]),
  onFocusRow: PropTypes.func,
}

TableRow.defaultProps = {
  cellRenderer: TableCell,
  isSelected: false,
  hasFocus: false,
  height: 35,
  pinned: 'none',
}

export default compose(
  // withStyles(styles),
  injectIntl,
)(TableRow)
