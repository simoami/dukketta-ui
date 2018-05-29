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

  static mapChildColumns(columnProps) {
    return React.Children.map(columnProps.children, (child, index) => {
      return child ? TableColumn.toColDef(child.props, child.key, index) : null;
    })
  }

  static toColDef(columnProps, key, index) {
    let colDef = TableColumn.createColDefFromGridColumn(columnProps, key, index);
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

  static createColDefFromGridColumn(columnProps, key, index) {
    let colDef = { key, colIdx: index };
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
  'headerClass',
  'key',
  'cellClass',
  'headerClass',
  'cellRenderer',
  'editor',
  'pinned',
  'align'
];
ColDefUtil.OBJECT_PROPERTIES = [
  // 'cellStyle'
  // 'cellRendererParams',
  // 'editorParams',
  // 'pinnedRowCellRendererParams',
  // 'filterParams',
  // 'headerComponent',
  // 'headerComponentParams',
  // 'refData'
];
ColDefUtil.ARRAY_PROPERTIES = [
  'children'
];
ColDefUtil.NUMBER_PROPERTIES = [
  'width'
];
ColDefUtil.BOOLEAN_PROPERTIES = [
  'hide',
  'suppressSelection',
  'editable'
  // 'autoHeight'
];
ColDefUtil.FUNCTION_PROPERTIES = [
  'cellRenderer',
  'getRowMetaData'
  // 'pinnedRowCellRenderer',
  // 'colSpan',
  // 'onCellValueChanged',
  // 'onCellClicked',
  // 'onCellDoubleClicked',
  // 'tooltip'
];

addProperties(ColDefUtil.BOOLEAN_PROPERTIES, PropTypes.bool);
addProperties(ColDefUtil.STRING_PROPERTIES, PropTypes.string);
addProperties(ColDefUtil.OBJECT_PROPERTIES, PropTypes.object);
addProperties(ColDefUtil.ARRAY_PROPERTIES, PropTypes.array);
addProperties(ColDefUtil.NUMBER_PROPERTIES, PropTypes.number);
addProperties(ColDefUtil.FUNCTION_PROPERTIES, PropTypes.func);
