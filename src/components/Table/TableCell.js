import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'recompose';
import { withStyles } from '@material-ui/core/styles';
import { injectIntl } from 'react-intl';
import isEqual from 'lodash.isequal';

import classnames from 'classnames';
import { copy, isFunction } from 'core/helpers/common';
import { isColPinnedToSide, isColPinned } from './utils/ColumnUtils';
import SimpleCellRenderer from './renderers/SimpleCellRenderer';
import EditorContainer from './editors/EditorContainer';
import CellAction from './CellAction';

const styles = theme => ({
  bodyCell: {
    display: 'inline-block',
    userSelect: 'none',
    outline: 'none',
    boxSizing: 'border-box',
    cursor: 'default',
    // position: 'absolute',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    border: '1px solid transparent',
    // lineHeight: '26px',
    width: 150,
    paddingLeft: theme.spacing(1),
    paddingRight: theme.spacing(1),
    '&.editing': {
      padding: 0,
      overflow: 'visible'
    },
    '&:not(.editing) .table-cell-value': {
      position: 'relative',
      top: '50%',
      transform: 'translateY(-50%)'
    },
    '& .editor-main': {
      boxSizing: 'border-box',
      outline: 'none',
      display: 'block',
      width: '100%',
      fontFamily: 'inherit',
      fontSize: 'inherit',
      lineHeight: 1.42857143,
      backgroundColor: 'transparent',
      border: 'none',
      boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.1)'
    }
  },
  cellValue: {
    boxSizing: 'border-box',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
    overflow: 'hidden'
    // display: 'flex',
    // alignItems: 'center'
  },
  pinnedLeftLastCell: {
    borderRight: `1px solid ${theme.palette.divider}`
  },
  pinnedRightFirstCell: {
    borderLeft: `1px solid ${theme.palette.divider}`
  },
  cellFocus: {
    border: `1px solid ${theme.palette.secondary.main}`,
    outline: 'initial'
  },
  centerAlignedCell: {
    justifyContent: 'center',
    textAlign: 'center'
  },
  rightAlignedCell: {
    justifyContent: 'flex-end',
    textAlign: 'right'
  }
});

const ExcelColumnShape = {
  headerName: PropTypes.node.isRequired,
  key: PropTypes.string.isRequired,
  width: PropTypes.number.isRequired,
  filterable: PropTypes.bool
};

const CellMetaDataShape = {
  selected: PropTypes.object.isRequired,
  copied: PropTypes.object,
  onCellClick: PropTypes.func.isRequired,
  onCellDoubleClick: PropTypes.func.isRequired,
  onCommit: PropTypes.func.isRequired,
  onCommitCancel: PropTypes.func.isRequired,
  getCellActions: PropTypes.func
};

class TableCell extends React.Component {
  static propTypes = {
    rowIdx: PropTypes.number.isRequired,
    idx: PropTypes.number.isRequired,
    absoluteIdx: PropTypes.number.isRequired,
    selected: PropTypes.shape({
      idx: PropTypes.number.isRequired
    }),
    selectedColumn: PropTypes.object,
    isLastCell: PropTypes.bool,
    height: PropTypes.number,
    tabIndex: PropTypes.number,
    column: PropTypes.shape(ExcelColumnShape).isRequired,
    value: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
      PropTypes.object,
      PropTypes.bool
    ]),
    isRowSelected: PropTypes.bool,
    cellMetaData: PropTypes.shape(CellMetaDataShape).isRequired,
    className: PropTypes.string,
    cellControls: PropTypes.any,
    rowData: PropTypes.object.isRequired,
    forceUpdate: PropTypes.bool,
    isScrolling: PropTypes.bool.isRequired,
    tooltip: PropTypes.string,
    isCellValueChanging: PropTypes.func,
    children: PropTypes.oneOfType([
      PropTypes.arrayOf(PropTypes.node),
      PropTypes.node
    ])
  };

  static defaultProps = {
    tabIndex: 0,
    value: '',
    isCellValueChanging: (value, nextValue) => value !== nextValue
  };

  state = {
    isCellValueChanging: false,
    isLockChanging: false
  };

  componentDidMount() {
    this.checkFocus();
  }

  componentWillReceiveProps(nextProps) {
    this.setState({
      isCellValueChanging: this.props.isCellValueChanging(
        this.props.value,
        nextProps.value
      ),
      isLockChanging: this.props.column.pinned !== nextProps.column.pinned
    });
  }

  componentDidUpdate() {
    this.checkFocus();
    if (this.state.isCellValueChanging && this.props.selectedColumn != null) {
      this.applyUpdateClass();
    }
    if (this.state.isLockChanging && !isColPinned(this.props.column)) {
      this.removeScroll();
    }
  }

  // shouldComponentUpdate(nextProps) {
  //   let shouldUpdate = this.props.column.width !== nextProps.column.width
  //     || this.props.column.left !== nextProps.column.left
  //     || this.props.column.cellClass !== nextProps.column.cellClass
  //     || this.props.height !== nextProps.height
  //     || this.props.rowIdx !== nextProps.rowIdx
  //     || this.isCellSelectionChanging(nextProps)
  //     || this.props.isRowSelected !== nextProps.isRowSelected
  //     || this.isSelected()
  //     || this.props.isCellValueChanging(this.props.value, nextProps.value)
  //     || this.props.forceUpdate === true
  //     || this.props.className !== nextProps.className
  //     || this.hasChangedDependentValues(nextProps)
  //     || this.props.column.pinned !== nextProps.column.pinned;
  //   return shouldUpdate;
  // }

  onCellFocus = e => {
    let meta = this.props.cellMetaData;
    if (meta != null && isFunction(meta.onCellFocus)) {
      meta.onCellFocus(
        {
          rowIdx: this.props.rowIdx,
          idx: this.props.idx,
          absoluteIdx: this.props.absoluteIdx,
          pinned: this.props.column.pinned || false
        },
        e
      );
    }
  };

  onCellClick = e => {
    let meta = this.props.cellMetaData;
    if (meta != null && isFunction(meta.onCellClick)) {
      meta.onCellClick(
        {
          rowIdx: this.props.rowIdx,
          idx: this.props.idx,
          absoluteIdx: this.props.absoluteIdx,
          pinned: this.props.column.pinned || false
        },
        e
      );
    }
  };

  onCellDoubleClick = e => {
    let meta = this.props.cellMetaData;
    if (meta != null && isFunction(meta.onCellDoubleClick)) {
      meta.onCellDoubleClick(
        {
          rowIdx: this.props.rowIdx,
          idx: this.props.idx,
          absoluteIdx: this.props.absoluteIdx,
          pinned: this.props.column.pinned || false
        },
        e
      );
    }
  };

  getStyle = () => {
    let style = {
      width: this.props.column.width,
      height: this.props.height,
      left: this.props.column.left
      // contain: 'layout'
    };
    return style;
  };

  getCellRenderer = () => {
    let col = this.props.column;
    if (this.isActive()) {
      return (
        <EditorContainer
          rowData={this.getRowData()}
          rowIdx={this.props.rowIdx}
          value={this.props.value}
          idx={this.props.idx}
          cellMetaData={this.props.cellMetaData}
          column={col}
          height={this.props.height}
        />
      );
    }

    return this.props.column.cellRenderer;
  };

  getRowData = (props = this.props) => {
    return props.rowData.toJSON ? props.rowData.toJSON() : props.rowData;
  };

  getCellRendererDependencies = () => {
    // convention based method to get corresponding Id or Name of any Name or Id property
    if (isFunction(this.props.column.getRowMetaData)) {
      return this.props.column.getRowMetaData(
        this.getRowData(),
        this.props.column,
        this.props.rowIdx
      );
    }
    return {
      rowIdx: this.props.rowIdx,
      column: this.props.column,
      rowData: this.getRowData()
    };
  };

  getCellClass = () => {
    const { classes, column, idx } = this.props;
    let className = classnames(
      this.props.column.cellClass,
      classes.bodyCell,
      this.props.className,
      'table-cell',
      column.pinned === 'left'
        ? 'table-cell-pinned table-cell-pinned-left'
        : null,
      column.pinned === 'right'
        ? 'table-cell-pinned table-cell-pinned-right'
        : null
    );
    let extraClasses = classnames({
      'table-row-selected': this.props.isRowSelected,
      [classes.centerAlignedCell]: column.align === 'center',
      [classes.rightAlignedCell]: column.align === 'right',
      [classes.pinnedLeftLastCell]:
        isColPinnedToSide(column, 'left') && idx === 1 - 1,
      [classes.pinnedRightFirstCell]:
        isColPinnedToSide(column, 'right') && idx === 0,
      [classes.cellFocus]: this.isSelected(),
      editing: this.isActive(),
      'cell-tooltip': !!this.props.tooltip,
      'last-column': this.props.column.isLastColumn
    });
    return classnames(className, extraClasses);
  };

  getUpdateCellClass = () => {
    return this.props.column.getUpdateCellClass ?
      this.props.column.getUpdateCellClass(
        this.props.selectedColumn,
        this.props.column,
        this.state.isCellValueChanging
      )
      : '';
  };

  isColumnSelected = () => {
    let meta = this.props.cellMetaData;
    if (meta == null) {
      return false;
    }

    return (
      meta.selected &&
      meta.selected.idx === this.props.idx &&
      isColPinnedToSide(this.props.column, meta.selected.pinned)
    );
  };

  isSelected = () => {
    let meta = this.props.cellMetaData;
    if (meta == null) {
      return false;
    }

    return (
      meta.selected &&
      meta.selected.rowIdx === this.props.rowIdx &&
      meta.selected.idx === this.props.idx &&
      isColPinnedToSide(this.props.column, meta.selected.pinned)
    );
  };

  isActive = () => {
    let meta = this.props.cellMetaData;
    if (meta == null) {
      return false;
    }
    return this.isSelected() && meta.selected.active === true;
  };

  isCellSelectionChanging = nextProps => {
    let meta = this.props.cellMetaData;
    if (meta == null) {
      return false;
    }
    let nextSelected = nextProps.cellMetaData.selected;
    if (meta.selected && nextSelected) {
      return (
        this.props.idx === nextSelected.idx ||
        this.props.idx === meta.selected.idx
      );
    }

    return true;
  };

  isCellSelectEnabled = () => {
    let meta = this.props.cellMetaData;
    if (meta == null) {
      return false;
    }
    return meta.enableCellSelect;
  };

  hasChangedDependentValues = nextProps => {
    let currentColumn = this.props.column;
    let hasChangedDependentValues = false;

    if (currentColumn.getRowMetaData) {
      let currentRowMetaData = currentColumn.getRowMetaData(
        this.getRowData(),
        currentColumn,
        this.props.rowIdx
      );
      let nextColumn = nextProps.column;
      let nextRowMetaData = nextColumn.getRowMetaData(
        this.getRowData(nextProps),
        nextColumn,
        this.props.rowIdx
      );

      hasChangedDependentValues = !isEqual(currentRowMetaData, nextRowMetaData);
    }

    return hasChangedDependentValues;
  };

  applyUpdateClass = () => {
    let updateCellClass = this.getUpdateCellClass();
    // -> removing the class
    if (updateCellClass != null && updateCellClass !== '') {
      let cellDOMNode = this.node;
      if (cellDOMNode.classList) {
        cellDOMNode.classList.remove(updateCellClass);
        // -> and re-adding the class
        cellDOMNode.classList.add(updateCellClass);
      } else if (cellDOMNode.className.indexOf(updateCellClass) === -1) {
        // IE9 doesn't support classList, nor (I think) altering element.className
        // without replacing it wholesale.
        cellDOMNode.className = cellDOMNode.className + ' ' + updateCellClass;
      }
    }
  };

  setScrollLeft = scrollLeft => {
    let node = this.node;
    if (node) {
      let transform = `translate3d(${scrollLeft}px, 0px, 0px)`;
      node.style.webkitTransform = transform;
      node.style.transform = transform;
    }
  };

  removeScroll = () => {
    let node = this.node;
    if (node) {
      node.style.webkitTransform = null;
      node.style.transform = null;
    }
  };

  isFocusedOnBody = () => {
    return (
      document.activeElement == null ||
      (document.activeElement.nodeName &&
        typeof document.activeElement.nodeName === 'string' &&
        document.activeElement.nodeName.toLowerCase() === 'body')
    );
  };

  isFocusedOnCell = () => {
    return (
      document.activeElement &&
      document.activeElement.className.indexOf('table-cell') !== -1
    );
  };

  checkFocus = () => {
    if (this.isSelected() && !this.isActive()) {
      if (
        this.props.isScrolling &&
        !this.props.cellMetaData.isScrollingVerticallyWithKeyboard &&
        !this.props.cellMetaData.isScrollingHorizontallyWithKeyboard
      ) {
        return;
      }
      // If the enableCellAutoFocus is set in the ReactDataGrid props, it will allow the cell to take focus when the browser is focused on the body.
      // Otherwise, only focus to the current cell if the currently active node in the document is within the data grid.
      // Meaning focus should not be stolen from elements that the grid doesnt control.
      const cellAutoFocusEnabled =
        this.props.cellMetaData && this.props.cellMetaData.enableCellAutoFocus;
      let dataGridDOMNode =
        this.props.cellMetaData && this.props.cellMetaData.getDataGridDOMNode
          ? this.props.cellMetaData.getDataGridDOMNode()
          : null;
      if (
        this.isFocusedOnCell() ||
        (cellAutoFocusEnabled && this.isFocusedOnBody()) ||
        (dataGridDOMNode && dataGridDOMNode.contains(document.activeElement))
      ) {
        let cellDOMNode = this.node;
        if (cellDOMNode) {
          cellDOMNode.focus();
        }
      }
    }
  };

  // canEdit = () => {
  //   return (this.props.column.editor != null) || this.props.column.editable;
  // };

  createColumEventCallBack = (onColumnEvent, info) => {
    return e => {
      onColumnEvent(e, info);
    };
  };

  createCellEventCallBack = (gridEvent, columnEvent) => {
    return e => {
      gridEvent(e);
      columnEvent(e);
    };
  };

  createEventDTO = (gridEvents, columnEvents, onColumnEvent) => {
    let allEvents = Object.assign({}, gridEvents);

    for (let eventKey in columnEvents) {
      if (columnEvents.hasOwnProperty(eventKey)) {
        let eventInfo = {
          idx: this.props.idx,
          rowIdx: this.props.rowIdx,
          rowId: this.props.rowData[this.props.cellMetaData.rowKey],
          name: eventKey
        };
        let eventCallback = this.createColumEventCallBack(
          onColumnEvent,
          eventInfo
        );

        if (allEvents.hasOwnProperty(eventKey)) {
          let currentEvent = allEvents[eventKey];
          allEvents[eventKey] = this.createCellEventCallBack(
            currentEvent,
            eventCallback
          );
        } else {
          allEvents[eventKey] = eventCallback;
        }
      }
    }

    return allEvents;
  };

  getEvents = () => {
    let columnEvents = this.props.column
      ? Object.assign({}, this.props.column.events)
      : undefined;
    let onColumnEvent = this.props.cellMetaData
      ? this.props.cellMetaData.onColumnEvent
      : undefined;
    let gridEvents = {
      onClick: this.onCellClick,
      onFocus: this.onCellFocus,
      onDoubleClick: this.onCellDoubleClick,
      onContextMenu: this.onCellContextMenu
    };

    if (!columnEvents || !onColumnEvent) {
      return gridEvents;
    }

    return this.createEventDTO(gridEvents, columnEvents, onColumnEvent);
  };

  getKnownDivProps = () => {
    return copy(this.props, ['height', 'tabIndex', 'value']);
  };

  getCellActions() {
    const { cellMetaData, column, rowData, rowIdx } = this.props;
    if (cellMetaData && cellMetaData.getCellActions) {
      const cellActions = cellMetaData.getCellActions(column, rowData, rowIdx);
      if (cellActions && cellActions.length) {
        return cellActions.map((action, index) => {
          return (
            <CellAction key={index} action={action} isFirst={index === 0} />
          );
        });
      }
      return null;
    }
    return null;
  }

  renderCellContent = props => {
    let CellContent;
    let CellRenderer = this.getCellRenderer();
    if (React.isValidElement(CellRenderer)) {
      props.dependentValues = this.getCellRendererDependencies();
      CellContent = React.cloneElement(CellRenderer, props);
    } else if (isFunction(CellRenderer)) {
      CellContent = (
        <CellRenderer
          value={this.props.value}
          dependentValues={this.getCellRendererDependencies()}
        />
      );
    } else {
      CellContent = <SimpleCellRenderer value={this.props.value} />;
    }

    return (
      <div
        className={classnames(this.props.classes.cellValue, 'table-cell-value')}
      >
        {CellContent}
      </div>
    );
  };

  render() {
    if (this.props.column.hidden) {
      return null;
    }

    let style = this.getStyle();

    let className = this.getCellClass();
    const cellActions = this.getCellActions();

    const cellContent =
      this.props.children ||
      this.renderCellContent({
        value: this.props.value,
        column: this.props.column,
        rowIdx: this.props.rowIdx
      });

    let events = this.getEvents();
    const tooltip = this.props.tooltip ? (
      <span className="cell-tooltip-text">{this.props.tooltip}</span>
    ) : null;

    return (
      <div
        {...this.getKnownDivProps()}
        className={className}
        style={style}
        {...events}
        ref={node => {
          this.node = node;
        }}
      >
        {cellActions}
        {cellContent}
        {tooltip}
      </div>
    );
  }
}

export default compose(
  withStyles(styles),
  injectIntl
)(TableCell);
