import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';

import Typography             from '@material-ui/core/Typography';
import Divider                from '@material-ui/core/Divider';
import Tooltip                from '@material-ui/core/Tooltip';
import InfoOutlineIcon        from '@material-ui/icons/InfoOutline';

const styles = theme => ({
  root: {
    display: 'table'
  },
  content: {
    paddingTop: theme.spacing.unit / 2,
    paddingBottom: theme.spacing.unit / 2,
    paddingLeft: theme.spacing.unit * 2,
    paddingRight: theme.spacing.unit,
    whiteSpace: 'nowrap'
  },
  infoTip: {
    color: theme.palette.text.secondary,
    marginLeft: theme.spacing.unit / 2,
    width: 12,
    height: 12,
    verticalAlign: 'middle'
  },
  tooltip: {
    maxWidth: 300
  },
  title: {
    fontWeight: theme.typography.fontWeightRegular,
    display: 'inline',
    verticalAlign: 'middle'
  },
  titleColumn: {
    display: 'inline-block',
    boxSizing: 'border-box',
    width: '80%'
  },
  column: {
    display: 'inline-block',
    textAlign: 'center',
    fontWeight: theme.typography.fontWeightRegular,
    fontSize: '80%',
    width: 70
  }

});

class ReportHeaderRow extends React.PureComponent {

  getCells() {
    const {classes, columns, period} = this.props;
    const cells = [];
    const prefix = period === 'year' ? 'Y' : 'M';
    for(let i=0; i < columns; i++) {
      cells.push(<div key={`data-cell-${i}`} className={classes.column}>{`${prefix}${i+1}`}</div>);
    }
    return cells;
  }

  render() {

    const {classes, title, description, titleWidth} = this.props;

    return (
      <div className={classes.root}>
        <div className={classes.content}>
          <div className={classes.titleColumn} style={{width: titleWidth}}>
            <Typography variant="body1" className={classes.title}>{title}</Typography>
            {description &&
            <Tooltip classes={{popper: classes.tooltip}} placement="top" title={description}>
              <InfoOutlineIcon className={classes.infoTip}/>
            </Tooltip>
            }
          </div>
          {this.getCells()}
        </div>
        <Divider/>
      </div>
    );
  }
}

ReportHeaderRow.propTypes = {
  classes: PropTypes.object.isRequired,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node
  ]),
  title: PropTypes.string,
  titleWidth: PropTypes.number,
  description: PropTypes.string,
  columns: PropTypes.number,
  period: PropTypes.oneOf(['year', 'month'])
};

ReportHeaderRow.defaultProps = {
  titleWidth: 200,
  columns: 0,
  period: 'year'
};

export default withStyles(styles)(ReportHeaderRow);