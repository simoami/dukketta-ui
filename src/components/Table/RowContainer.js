import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';
import TableRow               from './TableRow';
import { getPinnedHeaderWidth } from './utils/ColumnUtils';
import { isRowSelected }      from './utils/RowUtils';

const styles = theme => ({
  tableBody: {
    boxSizing: 'border-box',
    width: '100%',
    height: '100%',
    display: 'flex',
    overflow: 'auto'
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
    overflowY: 'auto',
    backgroundColor: theme.standards.colors.gray[100]
  },
  pinnedRightColsContainer: {
    display: 'inline-block',
    position: 'relative'
  },
  bodyViewportWrapper: {
    flex: 1,
    overflow: 'auto'
  },
  bodyViewport: {
  },
  bodyContainer: {
    position: 'relative'
  }
});

const CellMetaDataShape = {
  selected: PropTypes.object.isRequired,
  copied: PropTypes.object,
  onCellClick: PropTypes.func.isRequired,
  onCellDoubleClick: PropTypes.func.isRequired,
  onCommit: PropTypes.func.isRequired,
  onCommitCancel: PropTypes.func.isRequired,
  getCellActions: PropTypes.func
};

class RowContainer extends React.PureComponent {

  static propTypes = {
    rowRenderer: PropTypes.oneOfType([PropTypes.func, PropTypes.element]),
    rowHeight: PropTypes.number.isRequired,
    minHeight: PropTypes.number,
    rows: PropTypes.arrayOf(PropTypes.object).isRequired,
    columns: PropTypes.oneOfType([PropTypes.object, PropTypes.array]).isRequired,
    defaultColWidth: PropTypes.number,
    onScroll: PropTypes.func,
    selectedRows: PropTypes.array,
    cellMetaData: PropTypes.shape(CellMetaDataShape).isRequired,
    rowKey: PropTypes.string,
    rowSelection: PropTypes.oneOfType([
      PropTypes.shape({
        indexes: PropTypes.arrayOf(PropTypes.number).isRequired
      }),
      PropTypes.shape({
        isSelectedKey: PropTypes.string.isRequired
      }),
      PropTypes.shape({
        keys: PropTypes.shape({
          values: PropTypes.array.isRequired,
          rowKey: PropTypes.string.isRequired
        }).isRequired
      })
    ]),
    isScrolling: PropTypes.bool,
    onContainerKeydown: PropTypes.func.isRequired,
    onContainerKeyup: PropTypes.func,
    onContainerClick: PropTypes.func.isRequired,
    onContainerDoubleClick: PropTypes.func.isRequired
  };

  static defaultProps = {
    rowRenderer: TableRow,
    // onRows: () => { },
    selectedRows: []
  };

  state = {
    selectedCell: null,
    focusRow: -1
  };

  hStickies = [];
  vStickies = [];

  componentWillMount() {

    this.rows = [];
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

    if (this.props.onScroll) {
      this.props.onScroll({scrollTop: e.target.scrollTop, scrollLeft: e.target.scrollLeft});
    }

  };

  onFocusRow = (params) => () => {

    this.setState({ focusRow: params.row });
  };

  isRowSelected = (idx, row) => {
    // Use selectedRows if set
    if (this.props.selectedRows !== null) {
      let selectedRows = this.props.selectedRows.filter(r => {
        let rowKeyValue = row.get ? row.get(this.props.rowKey) : row[this.props.rowKey];
        return r[this.props.rowKey] === rowKeyValue;
      });
      return selectedRows.length > 0 && selectedRows[0].isSelected;
    }

    // Else use new rowSelection props
    if (this.props.rowSelection) {
      let { keys, indexes, isSelectedKey } = this.props.rowSelection;
      return isRowSelected(keys, indexes, isSelectedKey, row, idx);
    }

    return false;
  };


  renderRow = (props) => {

    let RowsRenderer = this.props.rowRenderer;
    if (typeof RowsRenderer === 'function') {
      return <RowsRenderer {...props} />;
    }

    if (React.isValidElement(this.props.rowRenderer)) {
      return React.cloneElement(this.props.rowRenderer, props);
    }
  };

  getRows(side) {

    const {rowHeight, columns} = this.props;
    const pinned = side && side !== 'center' ? side : false;

    return this.props.rows
      .map((r, idx) => this.renderRow({
        key: `row-${idx}`,
        ref: (node) => this.rows[idx] = node,
        idx: idx,
        row: r.row,
        height: rowHeight,
        onMouseOver: this.onMouseOver,
        columns: columns || [],
        hasFocus: this.state.focusRow === idx,
        isSelected: this.isRowSelected(idx, r.row),
        cellMetaData: this.props.cellMetaData,
        isScrolling: this.props.isScrolling,
        pinned: pinned,
        onFocusRow: this.onFocusRow
      }));
  }

  getStyle = () => {
    return {
      overflow: 'auto',
      outline: 0,
      position: 'relative',
      height: this.props.height
    };
  };

  render() {

    const {classes, columns, defaultColWidth} = this.props;

    const pinnedLeftWidth = getPinnedHeaderWidth('left', columns, defaultColWidth);
    const pinnedRightWidth = getPinnedHeaderWidth('right', columns, defaultColWidth);

    const pinnedLeftRows = this.getRows('left');
    const centerRows = this.getRows('center');
    const pinnedRightRows = this.getRows('right');

    return (
      <div
        className={classes.tableBody}
        style={this.getStyle()}
        tabIndex={this.props.tabIndex}
        onKeyDown={this.props.onContainerKeydown}
        onKeyUp={this.props.onContainerKeyup}
        onClick={this.props.onContainerClick}
        onDoubleClick={this.props.onContainerDoubleClick}
      >

        {pinnedLeftWidth > 0 &&
        <div className={classes.pinnedLeftColsViewport} style={{width: pinnedLeftWidth}}>
          <div className={classes.pinnedLeftColsContainer}>

            {pinnedLeftRows}

          </div>
        </div>
        }

        <div className={classes.bodyViewportWrapper} onScroll={this.onScroll}>
          <div className={classes.bodyViewport}>
            <div className={classes.bodyContainer}>

              {centerRows}

            </div>
          </div>
        </div>

        {pinnedRightWidth > 0 &&
        <div className={classes.pinnedRightColsViewport} style={{width: pinnedRightWidth}}>
          <div className={classes.pinnedRightColsContainer}>

            { pinnedRightRows }

          </div>
        </div>
        }

      </div>
    );
  }
}
export default withStyles(styles)(RowContainer);