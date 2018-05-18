import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';
import { classnames }         from 'core/helpers/common';
import { getPinnedHeaderWidth, isColPinnedToSide } from './utils/ColumnUtils';

const styles = theme => ({
  tableHeader: {
    boxSizing: 'border-box',
    backgroundColor: theme.standards.colors.gray[200],
    fontSize: '75%',
    fontWeight: theme.typography.fontWeightRegular,
    color: theme.palette.text.secondary,
    display: 'flex',
    alignItems: 'stretch'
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
    display: 'inline-flex',
    height: '100%'
  },
  headerCell: {
    boxSizing: 'border-box',
    display: 'flex',
    cursor: 'default',
    height: '100%',
    alignItems: 'center',
    paddingLeft: theme.spacing.unit,
    paddingRight: theme.spacing.unit,
    position: 'relative'
  },
  // TODO need to move below into a header cell component
  centerAlignedCell: {
    justifyContent: 'center'
  },
  rightAlignedCell: {
    justifyContent: 'flex-end'
  }
});

class HeaderContainer extends React.PureComponent {

  static propTypes = {
    columns: PropTypes.oneOfType([PropTypes.object, PropTypes.array]).isRequired,
    defaultColWidth: PropTypes.number,
    headerHeight: PropTypes.number.isRequired
  };

  simpleRenderer = (column) => {
    return column.headerName;
  };


  getHeaderCol = (column, index) => {

    const { classes, defaultColWidth } = this.props;
    let _renderer;
    if (column.headerRenderer) {
      _renderer = column.headerRenderer(column, index);
    } else if (column.key === 'select-row') {
      _renderer = <div></div>;
    } else {
      _renderer = this.simpleRenderer(column)
    }
    return <div key={column.key}
                className={classnames({
                  [classes.headerCell]: true,
                  [classes.centerAlignedCell]: column.align === 'center',
                  [classes.rightAlignedCell]: column.align === 'right',
                  [column.headerClass]: !!column.headerClass
                })}
                style={{ width: column.width || defaultColWidth }}>{_renderer}</div>;
  };

  getCenterHeaderCols = () => {

    return this.props.columns.filter(c => !c.pinned && !c.hide)
      .map((col, index) => this.getHeaderCol(col, index));
  };

  getPinnedHeaderCols = (side) => {

    return this.props.columns.filter(c => isColPinnedToSide(c, side) && !c.hide)
      .map(col => this.getHeaderCol(col));
  };

  render() {

    const {classes, headerHeight, columns, defaultColWidth} = this.props;

    const pinnedLeftWidth = getPinnedHeaderWidth('left', columns, defaultColWidth);
    const pinnedRightWidth = getPinnedHeaderWidth('right', columns, defaultColWidth);

    return (

      <div className={classes.tableHeader} style={{ height: headerHeight }}>

        { pinnedLeftWidth > 0 &&
        <div className={classes.pinnedLeftHeaders} style={{width: pinnedLeftWidth}}>
          <div className={classes.headerRow} style={{width: pinnedLeftWidth}}>
            {this.getPinnedHeaderCols('left')}
          </div>
        </div>
        }

        <div className={classes.headerViewport}>
          <div className={classes.headerContainer} data-sticky-horizontal>
            <div className={classes.headerRow}>
              {this.getCenterHeaderCols()}
            </div>
          </div>
        </div>

        { pinnedRightWidth > 0 &&
        <div className={classes.pinnedRightHeaders} style={{width: pinnedRightWidth}}>
          <div className={classes.headerRow} style={{width: pinnedRightWidth}}>
            {this.getPinnedHeaderCols('right')}
          </div>
        </div>
        }
      </div>

    );
  }
}
export default withStyles(styles)(HeaderContainer);