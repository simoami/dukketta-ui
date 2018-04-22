import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from 'material-ui/styles';
import TableColumn            from './TableColumn';
import { injectIntl }         from 'react-intl';
import { classnames }   from 'core/helpers/common';

const styles = theme => ({
  bodyCell: {
    userSelect: 'none',
    boxSizing: 'border-box',
    display: 'flex',
    cursor: 'default',
    alignItems: 'center',
    height: '100%',
    overflow: 'hidden',
    // position: 'absolute',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    paddingTop: 2,
    paddingBottom: 2,
    paddingLeft: 11,
    paddingRight: 11,
    border: '1px solid transparent',
    // lineHeight: '26px',
    width: 150
    // '&:hover': {
    //   backgroundColor: theme.standards.colors.gray[200]
    // }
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
    justifyContent: 'center'
  },
  rightAlignedCell: {
    justifyContent: 'flex-end'
  }
});

class TableCell extends React.PureComponent {

  static propTypes = {
    row: PropTypes.number,
    col: PropTypes.number,
    def: PropTypes.object,
    visibleCols: PropTypes.array,
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    data: PropTypes.object,
    selectCell: PropTypes.func,
    editCell: PropTypes.func,
    getSelectedCell: PropTypes.func
  };

  state = {};
  // value = null;
  // data = null;
  // col = 0;
  // row = 0;
  // def = {};
  defaultColWidth = 70;

  // constructor(params) {
  //   this.value = params.value;
  //   this.data = params.data;
  //   this.col = params.col;
  //   this.row = params.row;
  //   this.def = params.def;
  // }

  render() {

    const { classes, col, def, visibleCols, key } = this.props;
    const renderer = this.getCellRenderer(def);
    return (<div key={key}
                 className={classnames({
                   [classes.bodyCell]: true,
                   [classes.centerAlignedCell]: def.align === 'center',
                   [classes.rightAlignedCell]: def.align === 'right',
                   [classes.pinnedLeftLastCell]: TableColumn.isColPinnedToSide(def, 'left') && col === (visibleCols.length - 1),
                   [classes.pinnedRightFirstCell]: TableColumn.isColPinnedToSide(def, 'right') && col === 0,
                   [classes.cellFocus]: this.isCellSelected()
                 })}
                 style={{ width: def.width || this.defaultColWidth }}
                 onClick={this.selectCell}
                 onDoubleClick={this.editCell}
    >{ renderer(this.props) }</div>
    );
  }

  isCellSelected() {
    const selectedCell = this.props.getSelectedCell();
    return selectedCell && selectedCell.row === this.props.row &&
      selectedCell.col === this.props.col && selectedCell.pinned === this.props.def.pinned;
  }

  isCellEditable() {
    return !!this.def.editable;
  }

  selectCell = () => {
    if (this.props.def.suppressSelection) {
      return;
    }
    this.props.selectCell(this.props);
    // this.setState({ selectedCell: { row: this.props.row, col: this.props.col, pinned: this.props.def.pinned }});
  };

  editCell = () => {
    if (this.props.def.editable) {
      console.log('Edit ', this.props.value);
    }
  };

  defaultCellRenderers = {
    string: (params) => {
      return params.value;
    },
    number: (params) => {
      return this.props.intl.formatNumber(params.value);
    },
    decimal: (params) => {
      return this.props.intl.formatNumber(params.value, { format: 'decimal'});
    },
    percent: (params) => {
      return this.props.intl.formatNumber(params.value, { format: 'percent'});
    },
    currency: (params) => {
      return this.props.intl.formatNumber(params.value, { format: 'currency'});
    }
  };

  getCellRenderer(colDef) {
    const renderer = colDef.cellRenderer || 'string';
    if (typeof renderer === 'string') {
      return this.defaultCellRenderers[renderer];
    }
    return renderer;
  }



/*
  onTabKeyDown(event) {
    if (this.beans.gridOptionsWrapper.isSuppressTabbing()) {
      return;
    }
    this.beans.rowRenderer.onTabKeyDown(this, event);
  }

  onBackspaceOrDeleteKeyPressed(key) {
    if (!this.editingCell) {
      this.startRowOrCellEdit(key);
    }
  }

  onEnterKeyDown() {
    if (this.editingCell || this.rowComp.isEditing()) {
      this.stopEditingAndFocus();
    } else {
      if (this.beans.gridOptionsWrapper.isEnterMovesDown()) {
        this.beans.rowRenderer.navigateToNextCell(null, Constants.KEY_DOWN, this.gridCell, false);
      } else {
        this.startRowOrCellEdit(Constants.KEY_ENTER);
      }
    }
  }

  navigateAfterEdit() {
    let fullRowEdit = this.beans.gridOptionsWrapper.isFullRowEdit();
    if (fullRowEdit) { return; }

    let enterMovesDownAfterEdit = this.beans.gridOptionsWrapper.isEnterMovesDownAfterEdit();

    if (enterMovesDownAfterEdit) {
      this.beans.rowRenderer.navigateToNextCell(null, Constants.KEY_DOWN, this.gridCell, false);
    }
  }

  onF2KeyDown() {
    if (!this.editingCell) {
      this.startRowOrCellEdit(Constants.KEY_F2);
    }
  }

  onEscapeKeyDown() {
    if (this.editingCell) {
      this.stopRowOrCellEdit(true);
      this.focusCell(true);
    }
  }

  onKeyPress(event) {
    // check this, in case focus is on a (for example) a text field inside the cell,
    // in which cse we should not be listening for these key pressed
    let eventTarget = _.getTarget(event);
    let eventOnChildComponent = eventTarget !== this.getGui();
    if (eventOnChildComponent) {
      return;
    }

    if (!this.editingCell) {
      let pressedChar = String.fromCharCode(event.charCode);
      if (pressedChar === ' ') {
        this.onSpaceKeyPressed(event);
      } else {
        if (_.isEventFromPrintableCharacter(event)) {
          this.startRowOrCellEdit(null, pressedChar);
          // if we don't prevent default, then the keypress also gets applied to the text field
          // (at least when doing the default editor), but we need to allow the editor to decide
          // what it wants to do. we only do this IF editing was started - otherwise it messes
          // up when the use is not doing editing, but using rendering with text fields in cellRenderer
          // (as it would block the the user from typing into text fields).
          event.preventDefault();
        }
      }
    }
  }

  onSpaceKeyPressed(event) {
    if (!this.editingCell && this.beans.gridOptionsWrapper.isRowSelection()) {
      let selected = this.rowNode.isSelected();
      this.rowNode.setSelected(!selected);
    }
    // prevent default as space key, by default, moves browser scroll down
    event.preventDefault();
  }

  onMouseDown(mouseEvent) {
    // we pass false to focusCell, as we don't want the cell to focus
    // also get the browser focus. if we did, then the cellRenderer could
    // have a text field in it, for example, and as the user clicks on the
    // text field, the text field, the focus doesn't get to the text
    // field, instead to goes to the div behind, making it impossible to
    // select the text field.
    this.focusCell(false);

    // if it's a right click, then if the cell is already in range,
    // don't change the range, however if the cell is not in a range,
    // we set a new range
    if (this.beans.rangeController) {
      let thisCell = this.gridCell;
      if (mouseEvent.shiftKey) {
        this.beans.rangeController.extendRangeToCell(thisCell);
      } else {
        let cellAlreadyInRange = this.beans.rangeController.isCellInAnyRange(thisCell);
        if (!cellAlreadyInRange) {
          this.beans.rangeController.setRangeToCell(thisCell);
        }
      }
    }

    let cellMouseDownEvent = this.createEvent(mouseEvent, Events.EVENT_CELL_MOUSE_DOWN);
    this.beans.eventService.dispatchEvent(cellMouseDownEvent);
  }
  
  onCellClicked(mouseEvent) {
    
    let cellClickedEvent = this.createEvent(mouseEvent, Events.EVENT_CELL_CLICKED);
    this.beans.eventService.dispatchEvent(cellClickedEvent);

    let colDef = this.column.getColDef();

    if (colDef.onCellClicked) {
      // to make callback async, do in a timeout
      setTimeout( ()=> colDef.onCellClicked(cellClickedEvent), 0);
    }

    let editOnSingleClick = this.beans.gridOptionsWrapper.isSingleClickEdit()
      && !this.beans.gridOptionsWrapper.isSuppressClickEdit();
    if (editOnSingleClick) {
      this.startRowOrCellEdit();
    }
  }*/


}

export default withStyles(styles)(injectIntl(TableCell));
