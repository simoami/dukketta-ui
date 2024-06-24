import React from 'react'
import PropTypes from 'prop-types'
import { withStyles } from '@material-ui/core/styles'
import { copy, isFunction, isKeyPrintable, isCtrlKeyHeldDown } from '@/core/helpers/common'
import TableColumn from './TableColumn'
import HeaderContainer from './HeaderContainer'
import RowContainer from './RowContainer'
import KeyCodes from './utils/KeyCodes'
import { canEdit, getColumn, isColPinned, isColPinnedToSide } from './utils/ColumnUtils'

const styles = (theme) => ({
  root: {
    boxSizing: 'border-box',
    borderBottom: `1px solid ${theme.palette.divider}`,
  },
})

const defaultParsePaste = (str) => str.split(/\r\n|\n|\r/).map((row) => row.split('\t'))

class Table extends React.Component {
  static propTypes = {
    classes: PropTypes.object.isRequired,
    gridOptions: PropTypes.object,
    headerHeight: PropTypes.number,
    rowHeight: PropTypes.number,
    rowRenderer: PropTypes.oneOfType([PropTypes.element, PropTypes.func]),
    emptyRowsView: PropTypes.func,
    enableCellSelect: PropTypes.bool,
    enableRowSelect: PropTypes.oneOfType([PropTypes.bool, PropTypes.string]),
    height: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
    onRowUpdated: PropTypes.func,
    rowGetter: PropTypes.oneOfType([PropTypes.func.isRequired, PropTypes.array.isRequired]),
    rowCount: PropTypes.number.isRequired,
    getCellActions: PropTypes.func,
    onGridRowsUpdated: PropTypes.func,
    // onRowSelect: PropTypes.func,
    rowKey: PropTypes.string,
    cellNavigationMode: PropTypes.oneOf(['none', 'loopOverRow', 'changeRow']),
    onCellSelected: PropTypes.func,
    onCellDeSelected: PropTypes.func,
    // tabIndex: PropTypes.number,
    rowSelection: PropTypes.shape({
      enableShiftSelect: PropTypes.bool,
      onRowsSelected: PropTypes.func,
      onRowsDeselected: PropTypes.func,
      showCheckbox: PropTypes.bool,
      selectBy: PropTypes.oneOfType([
        PropTypes.shape({
          indexes: PropTypes.arrayOf(PropTypes.number).isRequired,
        }),
        PropTypes.shape({
          isSelectedKey: PropTypes.string.isRequired,
        }),
        PropTypes.shape({
          keys: PropTypes.shape({
            values: PropTypes.array.isRequired,
            rowKey: PropTypes.string.isRequired,
          }).isRequired,
        }),
      ]).isRequired,
    }),
    onRowClick: PropTypes.func,
    onRowDoubleClick: PropTypes.func,
    onGridKeyUp: PropTypes.func,
    onGridKeyDown: PropTypes.func,
    onCheckCellIsEditable: PropTypes.func,
    enableCellAutoFocus: PropTypes.bool,
    onBeforeEdit: PropTypes.func,
    // selectAllRenderer: PropTypes.object,
    // minColumnWidth: PropTypes.number,
    // columnEquality: PropTypes.func,
    // onColumnResize: PropTypes.func,
    onScroll: PropTypes.func,
  }

  static defaultProps = {
    headerHeight: 25,
    enableCellSelect: false,
    tabIndex: -1,
    rowHeight: 35,
    enableRowSelect: false,
    height: 'auto',
    rowKey: 'id',
    cellNavigationMode: 'none',
    enableCellAutoFocus: true,
    onBeforeEdit: () => {},
    minColumnWidth: 80,
    // columnEquality: ColumnMetrics.sameColumn
  }

  gridOptions = {}
  defaultColWidth = 70

  gridRef = React.createRef()
  emptyRef = React.createRef()

  hStickies = []
  vStickies = []

  constructor(props, context) {
    super(props, context)
    const initialState = { selectedRows: [], scrollOffset: 0, lastRowIdxUiSelected: -1 }
    // if (props.enableCellSelect) {
    //   initialState.selected = { rowIdx: 0, idx: 0, absoluteIdx: 0, pinned: true };
    // } else {
    //   initialState.selected = { rowIdx: -1, idx: -1, absoluteIdx: -1, pinned: false };
    // }
    initialState.selected = { rowIdx: -1, idx: -1, absoluteIdx: -1, pinned: false }
    this.state = initialState
  }

  // eslint-disable-next-line camelcase
  UNSAFE_componentWillReceiveProps(props) {
    if (TableColumn.hasChildColumns(props)) {
      this.gridOptions.columns = TableColumn.mapChildColumns(props)
    }
  }

  // eslint-disable-next-line camelcase
  UNSAFE_componentWillMount() {
    const gridOptions = this.props.gridOptions || {}

    if (TableColumn.hasChildColumns(this.props)) {
      gridOptions.columns = TableColumn.mapChildColumns(this.props)
    }

    this.gridOptions = Object.assign(gridOptions, copy(this.props, ['headerHeight', 'rowHeight']))
  }

  componentDidMount() {
    this.hStickies = this.gridRef.current.querySelectorAll('[data-sticky-horizontal]')
    this.vStickies = this.gridRef.current.querySelectorAll('[data-sticky-vertical]')
    // Copy paste event handler
    document.addEventListener('copy', this.handleCopy)
    document.addEventListener('paste', this.handlePaste)
  }

  componentWillUnmount() {
    this.removeAllListeners()
  }

  removeAllListeners = () => {
    document.removeEventListener('copy', this.handleCopy)
    document.removeEventListener('paste', this.handlePaste)
  }

  handleCopy = (e) => {
    // console.debug('handleCopy Called')
    e.preventDefault()
    // const { topLeft, botRight } = this.state;
    //
    // // Loop through each row
    // const text = range(topLeft.rowIdx, botRight.rowIdx + 1).map(
    //   // Loop through each column
    //   rowIdx => columns.slice(topLeft.colIdx, botRight.colIdx + 1).map(
    //     // Grab the row values and make a text string
    //     col => this.rowGetter(rowIdx)[col.key],
    //   ).join('\t'),
    // ).join('\n');
    // console.debug('text', text);
    // e.clipboardData.setData('text/plain', text);
  }

  handlePaste = (e) => {
    // console.debug('handlePaste Called')
    // e.preventDefault()
    // const { topLeft } = this.state

    // const newRows = []
    const pasteData = defaultParsePaste(e.clipboardData.getData('text/plain'))

    /* eslint-disable no-console */
    console.debug('pasteData', pasteData)

    // pasteData.forEach((/* row */) => {
    //   const rowData = {}
    //   // Merge the values from pasting and the keys from the columns
    //   // columns.slice(topLeft.colIdx, topLeft.colIdx + row.length)
    //   //   .forEach((col, j) => {
    //   //     // Create the key-value pair for the row
    //   //     rowData[col.key] = row[j];
    //   //   });
    //   // Push the new row to the changes
    //   newRows.push(rowData)
    // })
    // // console.debug('newRows', newRows)

    // this.updateRows(topLeft.rowIdx, newRows)
  }

  updateRows = (startIdx, newRows) => {
    this.setState((state) => {
      const rows = state.rows.slice()
      for (let i = 0; i < newRows.length; i++) {
        if (startIdx + i < rows.length) {
          rows[startIdx + i] = { ...rows[startIdx + i], ...newRows[i] }
        }
      }
      return { rows }
    })
  }

  onScroll = (params) => {
    if (this.hStickies) {
      Array.prototype.forEach.call(
        this.hStickies,
        (el) => (el.style.left = `${-params.scrollLeft}px`),
      )
    }
    if (this.vStickies) {
      Array.prototype.forEach.call(
        this.vStickies,
        (el) => (el.style.top = `${params.scrollLeft}px`),
      )
    }
    if (this.props.onScroll) {
      this.props.onScroll(params)
    }
  }

  getColumn = (idx) => {
    return getColumn(this.gridOptions.columns, idx)
  }

  onKeyDown = (e) => {
    if (isCtrlKeyHeldDown(e)) {
      this.checkAndCall('onPressKeyWithCtrl', e)
    } else if (this.isKeyExplicitlyHandled(e.key)) {
      // break up individual keyPress events to have their own specific callbacks
      const callBack = `onPress${e.key}`
      this.checkAndCall(callBack, e)
    } else if (isKeyPrintable(e.keyCode)) {
      this.checkAndCall('onPressChar', e)
    }

    // Track which keys are currently down for shift clicking etc
    this._keysDown = this._keysDown || {}
    this._keysDown[e.keyCode] = true
    if (isFunction(this.props.onGridKeyDown)) {
      this.props.onGridKeyDown(e)
    }
  }

  onKeyUp = (e) => {
    // Track which keys are currently down for shift clicking etc
    this._keysDown = this._keysDown || {}
    delete this._keysDown[e.keyCode]

    if (isFunction(this.props.onGridKeyUp)) {
      this.props.onGridKeyUp(e)
    }
  }

  isKeyDown = (keyCode) => {
    if (!this._keysDown) return false
    return keyCode in this._keysDown
  }

  checkAndCall = (methodName, args) => {
    if (isFunction(this[methodName])) {
      this[methodName](args)
    }
  }

  isKeyExplicitlyHandled = (key) => {
    return isFunction(this[`onPress${key}`])
  }

  onSelect = (selected) => {
    if (
      this.state.selected.rowIdx !== selected.rowIdx ||
      this.state.selected.absoluteIdx !== selected.absoluteIdx ||
      this.state.selected.idx !== selected.idx ||
      this.state.selected.pinned !== selected.pinned ||
      this.state.selected.active === false
    ) {
      const idx = selected.idx
      const rowIdx = selected.rowIdx
      const column = this.getColumn(selected.absoluteIdx)
      if (!column || column.suppressSelection) {
        return
      }
      if (this.isCellWithinBounds(selected)) {
        const oldSelection = this.state.selected
        this.setState({ selected }, () => {
          if (typeof this.props.onCellDeSelected === 'function') {
            this.props.onCellDeSelected(oldSelection)
          }
          if (typeof this.props.onCellSelected === 'function') {
            this.props.onCellSelected(selected)
          }
        })
      } else if (rowIdx === -1 && idx === -1) {
        // When it's outside of the grid, set rowIdx anyway
        this.setState({ selected: { idx, rowIdx, pinned: false } })
      }
    }
  }

  onCellClick = (cell, e) => {
    if (this.isSelected(cell)) {
      this.onCellDoubleClick(cell, e)
      return
    }
    this.onSelect(cell)

    if (this.props.onRowClick && typeof this.props.onRowClick === 'function') {
      this.props.onRowClick(
        cell.rowIdx,
        this.props.rowGetter(cell.rowIdx),
        this.getColumn(cell.absoluteIdx),
      )
    }
    if (e) {
      e.stopPropagation()
    }
  }

  onCellFocus = (/* cell */) => {
    // this.onSelect(cell);
  }

  onCellDoubleClick = (cell, e) => {
    // this.onSelect(cell);
    if (this.props.onRowDoubleClick && typeof this.props.onRowDoubleClick === 'function') {
      this.props.onRowDoubleClick(
        cell.rowIdx,
        this.props.rowGetter(cell.rowIdx),
        this.getColumn(cell.absoluteIdx),
      )
    }
    this.setActive()
    if (e) {
      e.stopPropagation()
    }
  }

  onPressArrowUp = (e) => {
    this.moveSelectedCell(e, -1, 0)
  }

  onPressArrowDown = (e) => {
    this.moveSelectedCell(e, 1, 0)
  }

  onPressArrowLeft = (e) => {
    this.moveSelectedCell(e, 0, -1)
  }

  onPressArrowRight = (e) => {
    this.moveSelectedCell(e, 0, 1)
  }

  onPressTab = (e) => {
    if (e.shiftKey) {
      this.moveSelectedCell(e, 0, -1)
    } else {
      this.moveSelectedCell(e, 0, 1)
    }
  }

  onPressEnter = (e) => {
    this.setActive(e.key)
  }

  onPressDelete = (e) => {
    this.setActive(e.key)
  }

  onPressEscape = (e) => {
    this.setInactive(e.key)
  }

  onPressBackspace = (e) => {
    this.setActive(e.key)
  }

  onPressChar = (e) => {
    if (isKeyPrintable(e.keyCode)) {
      this.setActive(e.keyCode)
    }
  }

  onGridRowsUpdated = (cellKey, fromRow, toRow, updated, action, originRow) => {
    const rowIds = []

    for (let i = fromRow; i <= toRow; i++) {
      rowIds.push(this.props.rowGetter(i)[this.props.rowKey])
    }

    const fromRowData = this.props.rowGetter(action === 'COPY_PASTE' ? originRow : fromRow)
    const fromRowId = fromRowData[this.props.rowKey]
    const toRowId = this.props.rowGetter(toRow)[this.props.rowKey]
    this.props.onGridRowsUpdated({
      cellKey,
      fromRow,
      toRow,
      fromRowId,
      toRowId,
      rowIds,
      updated,
      action,
      fromRowData,
    })
  }

  onCellCommit = (commit) => {
    const selected = Object.assign({}, this.state.selected)
    selected.active = false
    this.setState({ selected: selected })

    if (this.props.onRowUpdated) {
      this.props.onRowUpdated(commit)
    }

    const targetRow = commit.rowIdx

    if (this.props.onGridRowsUpdated) {
      this.onGridRowsUpdated(commit.cellKey, targetRow, targetRow, commit.updated, 'CELL_UPDATE')
    }
  }

  isCellWithinBounds = ({ absoluteIdx, rowIdx }) => {
    return (
      absoluteIdx >= 0 &&
      rowIdx >= 0 &&
      absoluteIdx < this.getTotalColumns() &&
      rowIdx < this.props.rowCount
    )
  }

  getRowSelectionProps = () => {
    if (this.props.rowSelection) {
      return this.props.rowSelection.selectBy
    }

    return null
  }

  getSelectedRows = () => {
    if (this.props.rowSelection) {
      return null
    }

    return this.state.selectedRows.filter((r) => r.isSelected === true)
  }

  scrollToColumn = (colIdx) => {
    if (this.gridRef) {
      const canvas = this.gridRef.current.querySelector('.table-body-viewport')
      if (canvas) {
        let left = 0
        let locked = 0
        let lockedCount = 0

        for (let i = 0; i < colIdx; i++) {
          const column = this.getColumn(i)
          if (column) {
            if (column.width) {
              left += column.width
            }
            if (isColPinned(column)) {
              locked += column.width
              lockedCount += 1
            }
          }
        }

        const selectedColumn = this.getColumn(colIdx + lockedCount)
        if (selectedColumn && !isColPinned(selectedColumn)) {
          const scrollLeft = left - locked - canvas.scrollLeft
          const scrollRight = left - locked + selectedColumn.width - canvas.scrollLeft

          if (scrollLeft < 0) {
            canvas.scrollLeft += scrollLeft
          } else if (scrollRight > canvas.clientWidth) {
            const scrollAmount = scrollRight - canvas.clientWidth
            canvas.scrollLeft += scrollAmount
          }
        }
      }
    }
  }

  deselect = () => {
    const selected = { rowIdx: -1, idx: -1 }
    this.setState({ selected })
  }

  setActive = (keyPressed) => {
    const rowIdx = this.state.selected.rowIdx
    const row = this.props.rowGetter(rowIdx)

    const idx = this.state.selected.idx
    const absoluteIdx = this.state.selected.absoluteIdx
    const column = this.getColumn(absoluteIdx)

    if (canEdit(column, row, this.props.enableCellSelect) && !this.isActive()) {
      const selected = Object.assign({}, this.state.selected, {
        active: true,
        initialKeyCode: keyPressed,
      })
      let showEditor = true
      if (typeof this.props.onCheckCellIsEditable === 'function') {
        const args = Object.assign({}, { row, column }, selected)
        showEditor = this.props.onCheckCellIsEditable(args)
      }
      if (showEditor !== false) {
        if (isColPinned(column)) {
          this.setState({ selected })
        } else {
          this.setState({ selected }, () => {
            this.scrollToColumn(idx)
          })
        }
        this.props.onBeforeEdit()
      }
    }
  }

  setInactive = () => {
    const rowIdx = this.state.selected.rowIdx
    const row = this.props.rowGetter(rowIdx)

    const absoluteIdx = this.state.selected.absoluteIdx
    const col = this.getColumn(absoluteIdx)

    if (canEdit(col, row, this.props.enableCellSelect) && this.isActive()) {
      const selected = Object.assign({}, this.state.selected, { active: false })
      this.setState({ selected: selected })
    }
  }

  isActive = () => {
    return this.state.selected.active === true
  }

  isSelected = (cell) => {
    const { absoluteIdx, rowIdx } = this.state.selected
    return absoluteIdx === cell.absoluteIdx && rowIdx === cell.rowIdx
  }

  moveSelectedCell = (e, rowDelta, cellDelta) => {
    // we need to prevent default as we control grid scroll
    // otherwise it moves every time you left/right
    e.preventDefault()
    const { cellNavigationMode } = this.props
    const { idx, absoluteIdx, rowIdx, pinned } = this.calculateNextSelectionPosition(
      cellNavigationMode,
      cellDelta,
      rowDelta,
    )
    if (!pinned) {
      this.scrollToColumn(idx)
    }
    this.onSelect({ idx, absoluteIdx, rowIdx, pinned })
  }

  getTotalColumns = (includeHidden) => {
    const { enableRowSelect } = this.props
    const columns = this.gridOptions.columns
    const count = includeHidden === true ? columns.length : columns.filter((c) => !c.hide).length
    return enableRowSelect ? count + 1 : count
  }

  calculateNextSelectionPosition = (cellNavigationMode, cellDelta, rowDelta) => {
    let _rowDelta = rowDelta
    const absoluteIdx = this.state.selected.absoluteIdx + cellDelta
    const column = this.getColumn(absoluteIdx)
    const pinned = column ? column.pinned : this.state.selected.pinned
    const totalColumns = this.getTotalColumns()
    const totalPinnedLeft = this.gridOptions.columns.filter(
      (c) => isColPinnedToSide(c, 'left') && !c.hide,
    ).length
    const totalPinnedRight = this.gridOptions.columns.filter(
      (c) => isColPinnedToSide(c, 'right') && !c.hide,
    ).length
    const totalCenterCols = totalColumns - totalPinnedLeft - totalPinnedRight
    let idx = absoluteIdx
    if (!pinned) {
      idx = idx - totalPinnedLeft
    } else if (pinned === 'right') {
      idx = idx - totalPinnedLeft - totalCenterCols
    }
    if (cellDelta > 0) {
      if (this.isAtLastCellInRow(totalColumns)) {
        if (cellNavigationMode === 'changeRow') {
          _rowDelta = this.isAtLastRow() ? rowDelta : rowDelta + 1
          idx = this.isAtLastRow() ? idx : 0
        } else if (cellNavigationMode === 'loopOverRow') {
          idx = 0
        } else {
          // none
          // idx = 0;
        }
      }
    } else if (cellDelta < 0) {
      if (this.isAtFirstCellInRow()) {
        if (cellNavigationMode === 'changeRow') {
          _rowDelta = this.isAtFirstRow() ? rowDelta : rowDelta - 1
          idx = this.isAtFirstRow() ? 0 : totalColumns - 1
        } else if (cellNavigationMode === 'loopOverRow') {
          // LoopOverRow
          idx = totalColumns - 1
        } else {
          // none
        }
      }
    }
    const rowIdx = this.state.selected.rowIdx + _rowDelta
    return { idx, absoluteIdx, rowIdx, pinned }
  }

  isAtLastCellInRow = (totalColumns) => {
    return this.state.selected.idx === totalColumns - 1
  }

  isAtLastRow = () => {
    return this.state.selected.rowIdx === this.props.rowsCount - 1
  }

  isAtFirstCellInRow = () => {
    return this.state.selected.idx === 0
  }

  isAtFirstRow = () => {
    return this.state.selected.rowIdx === 0
  }

  getRows() {
    const { rowCount, rowGetter } = this.props

    if (Array.isArray(rowGetter)) {
      return rowGetter.slice()
    }
    const rows = []
    let i = 0
    while (i < rowCount) {
      const row = rowGetter(i)
      rows.push({ row })
      i++
    }
    return rows
  }

  render() {
    const { classes } = this.props

    const columns = this.gridOptions.columns
    const headerHeight = this.gridOptions.headerHeight

    const rows = this.getRows()
    const EmptyRowsView = this.props.emptyRowsView

    const cellMetaData = {
      rowKey: this.props.rowKey,
      selected: this.state.selected,
      hoveredRowIdx: this.state.hoveredRowIdx,
      onCellClick: this.onCellClick,
      onCellFocus: this.onCellFocus,
      onCellDoubleClick: this.onCellDoubleClick,
      onCommit: this.onCellCommit,
      onCommitCancel: this.setInactive,
      enableCellSelect: this.props.enableCellSelect,
      onColumnEvent: this.onColumnEvent,
      openCellEditor: this.openCellEditor,
      onRowHover: this.onRowHover,
      getDataGridDOMNode: this.getDataGridDOMNode,
      getCellActions: this.props.getCellActions,
      isScrollingVerticallyWithKeyboard:
        this.isKeyDown(KeyCodes.DownArrow) || this.isKeyDown(KeyCodes.UpArrow),
      isScrollingHorizontallyWithKeyboard:
        this.isKeyDown(KeyCodes.LeftArrow) ||
        this.isKeyDown(KeyCodes.RightArrow) ||
        this.isKeyDown(KeyCodes.Tab),
      enableCellAutoFocus: this.props.enableCellAutoFocus,
    }

    return (
      <div className={classes.root} ref={this.gridRef}>
        <HeaderContainer
          columns={columns}
          defaultColWidth={this.defaultColWidth}
          headerHeight={headerHeight}
          cellMetaData={cellMetaData}
        />

        {this.props.rowCount === 0 && this.props.emptyRowsView ? (
          <div ref={this.emptyRef} className="table-empty-view">
            <EmptyRowsView />
          </div>
        ) : (
          <RowContainer
            rowRenderer={this.props.rowRenderer}
            rowHeight={this.props.rowHeight}
            height={
              this.props.height === 'auto'
                ? this.props.height
                : this.props.height - this.props.headerHeight
            }
            rows={rows}
            columns={columns}
            defaultColWidth={this.defaultColWidth}
            onScroll={this.onScroll}
            selectedRows={this.getSelectedRows()}
            cellMetaData={cellMetaData}
            rowKey={this.props.rowKey}
            rowSelection={this.getRowSelectionProps()}
            isScrolling={this.state.isScrolling || false}
            onContainerKeydown={this.onKeyDown}
            onContainerKeyup={this.onKeyUp}
            onContainerClick={this.deselect}
            onContainerDoubleClick={this.deselect}
          />
        )}
      </div>
    )
  }
}

export default withStyles(styles)(Table)

export { TableColumn }
