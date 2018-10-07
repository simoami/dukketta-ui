import React                  from 'react';
import PropTypes              from 'prop-types';
import { compose }            from 'recompose';
import { withStyles }         from '@material-ui/core/styles';
import { injectIntl }         from 'react-intl';
import { copy }   from 'core/helpers/common';
import classnames             from 'classnames';
import { isColPinnedToSide, getColumn } from './utils/ColumnUtils';
import TableCell from './TableCell';
import { lighten }            from '@material-ui/core/styles/colorManipulator';

const styles = theme => ({
  bodyRow: {
    display: 'block',
    boxSizing: 'border-box',
    transition: 'background-color 0.1s',
    minWidth: '100%'
  },
  focusRow: {
    backgroundColor: lighten(theme.standards.colors.gray[200], 0.4)
  },
  selectedRow: {
    backgroundColor: theme.palette.primary.main.light
  }
});

const cellMetaDataShape = {
  selected: PropTypes.object.isRequired,
  onCellClick: PropTypes.func.isRequired,
  onCellDoubleClick: PropTypes.func.isRequired,
  onCommit: PropTypes.func.isRequired,
  onCommitCancel: PropTypes.func.isRequired,
  getCellActions: PropTypes.func
};

class TableRow extends React.PureComponent {

  static propTypes = {
    height: PropTypes.number.isRequired,
    columns: PropTypes.oneOfType([PropTypes.object, PropTypes.array]).isRequired,
    row: PropTypes.any.isRequired,
    cellRenderer: PropTypes.func,
    cellMetaData: PropTypes.shape(cellMetaDataShape),
    isSelected: PropTypes.bool,
    hasFocus: PropTypes.bool,
    idx: PropTypes.number.isRequired,
    expandedRows: PropTypes.arrayOf(PropTypes.object),
    extraClasses: PropTypes.string,
    forceUpdate: PropTypes.bool,
    isRowHovered: PropTypes.bool,
    pinned: PropTypes.oneOf(['left', 'right', false]),
    onFocusRow: PropTypes.func
  };

  static defaultProps = {
    cellRenderer: TableCell,
    isSelected: false,
    hasFocus: false,
    height: 35,
    pinned: 'none'
  };

  getSelectedColumn = () => {
    if (this.props.cellMetaData) {
      let selected = this.props.cellMetaData.selected;
      if (selected && selected.idx) {
        return getColumn(this.props.columns, selected.idx);
      }
    }
  };

  getKnownDivProps = () => {
    return copy(this.props, ['height']);
  };

  getCell = (column, i, selectedColumn, isLastCell) => {
    let CellRenderer = this.props.cellRenderer;
    const { idx, cellMetaData, columns, height } = this.props;
    const { key, cellRenderer } = column;
    const baseCellProps = {
      key: `${key}-${idx}`,
      idx: i,
      absoluteIdx: columns.indexOf(column),
      rowIdx: idx,
      height,
      column,
      cellMetaData
    };

    const { row, isSelected } = this.props;
    const cellProps = {
      ref: (node) => this[key] = node,
      value: this.getCellValue(key || i),
      rowData: row,
      isRowSelected: isSelected,
      selectedColumn,
      isLastCell,
      cellRenderer,
      isScrolling: this.props.isScrolling
    };

    return <CellRenderer {...baseCellProps} {...cellProps} />;
  };

  getCells = () => {
    const { pinned } = this.props;
    let cells = [];
    if (this.props.columns) {
      let selectedColumn = this.getSelectedColumn();
      this.props.columns
        .filter(c => isColPinnedToSide(c, pinned) && !c.hide)
        .forEach((column, i, total) => {
          const isLast = i === (total.length - 1);
          if (isLast) {
            column.isLastColumn = true;
          }
          let cell = this.getCell(column, i, selectedColumn, isLast);
          cells.push(cell);
        });
    }
    return cells;
  };

  getTotalWidth = () => {
    const { pinned } = this.props;
    let width = 0;
    if (this.props.columns) {
      this.props.columns
        .filter(c => isColPinnedToSide(c, pinned) && !c.hide)
        .forEach((column) => {
          width = width + column.width;
        });
    }
    return width;
  };


  getCellValue = (key) => {
    let val;
    if (key === 'select-row') {
      return this.props.isSelected;
    } else if (typeof this.props.row.get === 'function') {
      val = this.props.row.get(key);
    } else {
      val = this.props.row[key];
    }
    return val;
  };

  render() {
    const { classes } = this.props;
    let className = classnames({
      [classes.bodyRow]: true,
      ['table-row-even']: this.props.idx % 2 === 0,
      ['table-row-odd']: this.props.idx % 2 === 1,
      [this.props.extraClasses]: !!this.props.extraClasses,
      [classes.focusRow]: this.props.hasFocus,
      [classes.selectedRow]: this.props.isSelected
    });

    const cells = this.getCells();

    let style = {
      width: this.getTotalWidth(),
      height: this.props.height,
      contain: 'layout'
    };


    const events = {
      onMouseOver: this.props.onFocusRow({ row: this.props.idx }),
      onMouseOut: this.props.onFocusRow({ row: -1 })
    };

    return (
      <div {...this.getKnownDivProps() } className={className} {...events} style={style}>
        {
          React.isValidElement(this.props.row) ?
            this.props.row : cells
        }
      </div >
    );
  }

}

export default compose(
  withStyles(styles),
  injectIntl
)(TableRow);
