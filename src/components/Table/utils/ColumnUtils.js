
export function getPinnedHeaderWidth(side, colDefs, defaultWidth) {

  return colDefs.filter(c => isColPinnedToSide(c, side) && !c.hide)
    .reduce((x, col) => x + (col.width || defaultWidth), 0);
}

export function isColPinnedToSide(col, side) {
  if (col.pinned === side) {
    return true;
  }
  if (!col.pinned && side === 'none') {
    return true;
  }
  return side === 'left' && col.pinned === true;
}

export function isColPinned(col) {

  return col.pinned;
}

export function canEdit(col, rowData, enableCellSelect) {
  if (!col) return false;
  if (col.editable && typeof col.editable === 'function') {
    return enableCellSelect === true && col.editable(col, rowData);
  }
  return enableCellSelect === true && (!!col.editor || !!col.editable);
}

export function getColumn(columns, idx) {
  if (Array.isArray(columns)) {
    return columns[idx];
  } else if (typeof Immutable !== 'undefined') {
    return columns.get(idx);
  }
}

