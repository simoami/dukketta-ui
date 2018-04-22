import React                  from 'react';
import PropTypes              from 'prop-types';

export default class TableColumn extends React.Component {

  static defaultProps = {
    align: 'left',
    width: 70,
    pinned: false,
    suppressSelection: false,
    hide: false
  };

  render() {
    return null;
  }

  static isColPinnedToSide(col, side) {
    if (col.pinned === side) {
      return true;
    }
    return side === 'left' && col.pinned === true;
  }

  static mapChildColumnDefs(columnProps) {
    return React.Children.map(columnProps.children, (child) => {
      return TableColumn.toColDef(child.props);
    })
  }

  static toColDef(columnProps) {
    let colDef = TableColumn.createColDefFromGridColumn(columnProps);
    if (TableColumn.hasChildColumns(columnProps)) {
      colDef.children = TableColumn.getChildColDefs(columnProps.children);
    }
    return colDef;
  }

  static hasChildColumns(columnProps) {
    return React.Children.count(columnProps.children) > 0;
  }

  static getChildColDefs(columnChildren) {
    return React.Children.map(columnChildren, (child) => {
      return TableColumn.createColDefFromGridColumn(child.props)
    });
  }

  static createColDefFromGridColumn(columnProps) {
    let colDef = {};
    TableColumn.assign(colDef, columnProps);
    delete colDef.children;
    return colDef;
  }
        
  static assign(colDef, from) {
    // effectively Object.assign - here for IE compatibility
    return [from].reduce(function (r, o) {
      Object.keys(o).forEach(function (k) {
        r[k] = o[k];
      });
      return r;
    }, colDef);
  }
}

function addProperties(listOfProps, propType) {
  listOfProps.forEach((propKey) => {
    TableColumn[propKey] = propType;
  });
}

const ColDefUtil = {};

ColDefUtil.STRING_PROPERTIES = [
  'headerName',
  // 'headerClass',
  // 'colId',
  'field',
  // 'cellClass',
  // 'template',
  'cellRenderer',
  'cellEditor',
  'pinned',
  'align'
];
ColDefUtil.OBJECT_PROPERTIES = [
  // 'cellStyle'
  // 'cellRendererParams',
  // 'cellEditorParams',
  // 'pinnedRowCellRendererParams',
  // 'filterParams',
  // 'headerComponent',
  // 'headerComponentParams',
  // 'refData'
];
ColDefUtil.ARRAY_PROPERTIES = [
  'children'
  // 'sortingOrder',
  // 'menuTabs',
  // 'icons'
];
ColDefUtil.NUMBER_PROPERTIES = [
  // 'sortedAt',
  'width'
  // 'minWidth',
  // 'maxWidth'
];
ColDefUtil.BOOLEAN_PROPERTIES = [
  'hide',
  // 'checkboxSelection',
  // 'headerCheckboxSelection',
  'suppressSelection',
  // 'suppressMenu',
  // 'suppressSorting',
  // 'lockPosition',
  // 'lockVisible',
  // 'lockPinned',
  // 'suppressSizeToFit',
  // 'suppressResize',
  // 'suppressAutoSize',
  // 'enableValue',
  'editable'
  // 'autoHeight'
];
ColDefUtil.FUNCTION_PROPERTIES = [
  'cellRenderer'
  // 'pinnedRowCellRenderer',
  // 'valueFormatter',
  // 'pinnedRowValueFormatter',
  // 'valueParser',
  // 'comparator',
  // 'equals',
  // 'pivotComparator',
  // 'suppressKeyboardEvent',
  // 'colSpan',
  // 'getQuickFilterText',
  // 'newValueHandler',
  // 'onCellValueChanged',
  // 'onCellClicked',
  // 'onCellDoubleClicked',
  // 'onCellContextMenu',
  // 'tooltip',
  // 'cellRendererSelector',
  // 'cellEditorSelector'
];

addProperties(ColDefUtil.BOOLEAN_PROPERTIES, PropTypes.bool);
addProperties(ColDefUtil.STRING_PROPERTIES, PropTypes.string);
addProperties(ColDefUtil.OBJECT_PROPERTIES, PropTypes.object);
addProperties(ColDefUtil.ARRAY_PROPERTIES, PropTypes.array);
addProperties(ColDefUtil.NUMBER_PROPERTIES, PropTypes.number);
addProperties(ColDefUtil.FUNCTION_PROPERTIES, PropTypes.func);
