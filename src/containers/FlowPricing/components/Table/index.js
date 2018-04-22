import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from 'material-ui/styles';
import { copy, classnames }   from 'core/helpers/common';
import { injectIntl }         from 'react-intl';
import TableColumn            from './TableColumn';
import TableCell              from './TableCell';

const styles = theme => ({
  root: {
    boxSizing: 'border-box',
    borderBottom: `1px solid ${theme.palette.divider}`
  },
  tableHeader: {
    boxSizing: 'border-box',
    backgroundColor: theme.standards.colors.gray[200],
    fontSize: '75%',
    color: theme.palette.text.secondary,
    display: 'flex'
  },
  pinnedLeftHeaders: {
    boxSizing: 'border-box',
    display: 'inline-block',
    float: 'left',
    height: '100%',
    overflow: 'hidden'
  },
  pinnedRightHeaders: {
    boxSizing: 'border-box',
    display: 'inline-block',
    height: '100%',
    overflow: 'hidden'
  },
  headerViewport: {
    boxSizing: 'border-box',
    height: '100%',
    overflow: 'hidden',
    flex: 1
  },
  headerContainer: {
    boxSizing: 'border-box',
    height: '100%',
    position: 'relative',
    whiteSpace: 'nowrap'
  },
  headerRow: {
    display: 'inline-flex'
  },
  headerCell: {
    boxSizing: 'border-box',
    display: 'flex',
    cursor: 'default',
    height: '100%',
    alignItems: 'center',
    paddingLeft: 12,
    paddingRight: 12
  },
  tableBody: {
    boxSizing: 'border-box',
    width: '100%',
    height: '100%',
    display: 'flex'
    // position: 'absolute'
  },
  pinnedLeftColsViewport: {
    overflow: 'hidden'
  },
  pinnedLeftColsContainer: {
    // display: 'table-row-group',
    position: 'relative'
  },
  pinnedRightColsViewport: {
    overflowX: 'hidden',
    overflowY: 'auto'
  },
  pinnedRightColsContainer: {
    display: 'inline-block',
    position: 'relative'
  },
  bodyViewportWrapper: {
    flex: 1,
    height: '100%',
    overflow: 'hidden'
  },
  bodyViewport: {
    overflow: 'auto',
    height: '100%'
  },
  bodyContainer: {
    position: 'relative'
  },
  bodyRow: {
    boxSizing: 'border-box',
    transition: 'background-color 0.1s',
    whiteSpace: 'nowrap',
    display: 'inline-flex'
  },
  focusRow: {
    backgroundColor: theme.standards.colors.gray[200]
  },
  // TODO need to move below into a header cell component
  centerAlignedCell: {
    justifyContent: 'center'
  },
  rightAlignedCell: {
    justifyContent: 'flex-end'
  }
});

class Table extends React.PureComponent {

  gridOptions = {};
  defaultColWidth = 70;
  hStickies = [];
  vStickies = [];

  state = {
    selectedCell: null,
    focusRow: -1
  };

  static propTypes = {
    classes: PropTypes.object.isRequired,
    gridOptions: PropTypes.object,
    rowData: PropTypes.array,
    headerHeight: PropTypes.number,
    rowHeight: PropTypes.number
  };

  static defaultProps = {
    headerHeight: 25,
    rowHeight: 28
  };

  componentWillMount() {

    let gridOptions = this.props.gridOptions || {};

    if (TableColumn.hasChildColumns(this.props)) {
      gridOptions.columnDefs = TableColumn.mapChildColumnDefs(this.props);
    }

    this.gridOptions = Object.assign(gridOptions, copy(this.props, [
      'headerHeight',
      'rowHeight'
    ]));
  }

  componentDidMount() {

    this.hStickies = document.querySelectorAll('[data-sticky-horizontal]');
    this.vStickies = document.querySelectorAll('[data-sticky-vertical]');
  }

  onScroll = (e) => {

    if (this.hStickies) {
      this.hStickies.forEach((el) => el.style.left = `${-e.target.scrollLeft}px`);
    }
    if (this.vStickies) {
      this.vStickies.forEach((el) => el.style.top = `${e.target.scrollLeft}px`);
    }
  };

  getHeaderCol = (col) => {

    const { classes } = this.props;
    return (<div key={col.field}
                 className={classnames({
                   [classes.headerCell]: true,
                   [classes.centerAlignedCell]: col.align === 'center',
                   [classes.rightAlignedCell]: col.align === 'right'
                 })}
                 style={{ width: col.width || this.defaultColWidth }}>{col.headerName || col.field }</div>)
  };

  getCenterHeaderCols = () => {

    const colDefs = this.gridOptions.columnDefs || [];
    return colDefs.filter(c => !c.pinned && !c.hide)
      .map(col => this.getHeaderCol(col));
  };

  getPinnedHeaderCols = (side) => {

    const colDefs = this.gridOptions.columnDefs || [];
    return colDefs.filter(c => TableColumn.isColPinnedToSide(c, side) && !c.hide)
      .map(col => this.getHeaderCol(col));
  };

  getCenterValueCols = (rowData, rowIndex) => {

    const colDefs = this.gridOptions.columnDefs || [];
    return colDefs.filter(c => !c.pinned && !c.hide)
      .map((def, colIndex, cols) => {
        const params = {
          key: `row-center-${rowIndex}-cell-${colIndex}`,
          value: rowData[def.field],
          data: rowData,
          col: colIndex,
          row: rowIndex,
          def,
          visibleCols: cols,
          selectCell: this.selectCell,
          editCell: this.editCell,
          getSelectedCell: this.getSelectedCell
        };
        return React.createElement(TableCell, params, null);
      });
  };

  getPinnedValueCols = (rowData, rowIndex, side) => {

    const colDefs = this.gridOptions.columnDefs || [];
    return colDefs.filter(c => TableColumn.isColPinnedToSide(c, side) && !c.hide)
      .map((def, colIndex, cols) => {
        const params = {
          key: `row-pinned-${side}-${rowIndex}-cell-${colIndex}`,
          value: rowData[def.field],
          data: rowData,
          col: colIndex,
          row: rowIndex,
          def,
          visibleCols: cols,
          selectCell: this.selectCell,
          editCell: this.editCell,
          getSelectedCell: this.getSelectedCell
        };
        return React.createElement(TableCell, params, null);
      });
  };

  getPinnedHeaderWidth(side) {

    const colDefs = this.gridOptions.columnDefs || [];
    return colDefs.filter(c => TableColumn.isColPinnedToSide(c, side) && !c.hide)
      .reduce((x, col) => x + (col.width || this.defaultColWidth), 0);
  }

  selectCell = (params) => {

    this.setState({ selectedCell: { row: params.row, col: params.col, pinned: params.def.pinned }});
  };

  editCell = (params) => {

    if (params.def.editable) {
      console.log('Edit ', params.value);
    }
  };

  getSelectedCell = () => {

    return this.state.selectedCell;
  };

  focusRow = (params) => () => {

    this.setState({ focusRow: params.row });
  };

  render() {

    const {classes, rowData} = this.props;

    const pinnedLeftHeaderWidth = this.getPinnedHeaderWidth('left');
    const pinnedRightHeaderWidth = this.getPinnedHeaderWidth('right');

    return (
      <div className={classes.root}>

        <div className={classes.tableHeader}>

          { pinnedLeftHeaderWidth > 0 &&
          <div className={classes.pinnedLeftHeaders} style={{width: pinnedLeftHeaderWidth}}>
            <div className={classes.headerRow} style={{width: pinnedLeftHeaderWidth, height: this.gridOptions.headerHeight}}>
              {this.getPinnedHeaderCols('left')}
            </div>
          </div>
          }

          <div className={classes.headerViewport}>
            <div className={classes.headerContainer} data-sticky-horizontal>
              <div className={classes.headerRow} style={{ height: this.gridOptions.headerHeight }}>
                {this.getCenterHeaderCols()}
              </div>
            </div>
          </div>

          { pinnedRightHeaderWidth > 0 &&
          <div className={classes.pinnedRightHeaders} style={{width: pinnedRightHeaderWidth}}>
            <div className={classes.headerRow} style={{width: pinnedRightHeaderWidth, height: this.gridOptions.headerHeight}}>
              {this.getPinnedHeaderCols('right')}
            </div>
          </div>
          }

        </div>

        <div className={classes.tableBody}>


          {pinnedLeftHeaderWidth > 0 &&
          <div className={classes.pinnedLeftColsViewport} style={{width: pinnedLeftHeaderWidth}}>
            <div className={classes.pinnedLeftColsContainer}>
              {rowData.map((rowData, rowIndex) => (
                <div key={`row-pinned-left-${rowIndex}`}
                     className={classnames({ [classes.bodyRow]: true, [classes.focusRow]: this.state.focusRow === rowIndex})}
                     style={{height: this.gridOptions.rowHeight}}
                     onMouseOver={this.focusRow({ row: rowIndex })}
                     onMouseOut={this.focusRow({ row: -1 })}
                >
                  {this.getPinnedValueCols(rowData, rowIndex, 'left')}
                </div>
              ))}

            </div>
          </div>
          }

          <div className={classes.bodyViewportWrapper}>
            <div className={classes.bodyViewport} onScroll={this.onScroll}>
              <div className={classes.bodyContainer}>

                { rowData.map((rowData, rowIndex) => (
                  <div key={`row-center-${rowIndex}`}
                       className={classnames({ [classes.bodyRow]: true, [classes.focusRow]: this.state.focusRow === rowIndex})}
                       style={{ height: this.gridOptions.rowHeight }}
                       onMouseOver={this.focusRow({ row: rowIndex })}
                       onMouseOut={this.focusRow({ row: -1 })}
                  >
                    {this.getCenterValueCols(rowData, rowIndex)}
                  </div>
                ))}

              </div>
            </div>
          </div>

          {pinnedRightHeaderWidth > 0 &&
          <div className={classes.pinnedRightColsViewport} style={{width: pinnedRightHeaderWidth}}>
            <div className={classes.pinnedRightColsContainer}>

              {rowData.map((rowData, rowIndex) => (
                <div key={`row-pinned-right-${rowIndex}`}
                     className={classnames({ [classes.bodyRow]: true, [classes.focusRow]: this.state.focusRow === rowIndex})}
                     style={{height: this.gridOptions.rowHeight}}
                     onMouseOver={this.focusRow({ row: rowIndex })}
                     onMouseOut={this.focusRow({ row: -1 })}
                >
                  {this.getPinnedValueCols(rowData, rowIndex, 'right')}
                </div>
              ))}

            </div>
          </div>
          }

        </div>
      </div>
    );
  }

}

export default withStyles(styles)(injectIntl(Table));

export { TableColumn, TableCell };
