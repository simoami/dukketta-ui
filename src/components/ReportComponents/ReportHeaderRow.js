import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';
import { getPeriodLabel, parseDate }     from 'core/helpers/common'
import Typography             from '@material-ui/core/Typography';
import Divider                from '@material-ui/core/Divider';
import HelpIcon               from 'components/HelpIcon';
import { Consumer }           from './ReportConfigContext';

const styles = theme => ({
  root: {
    display: 'table'
  },
  content: {
    paddingTop: theme.spacing.unit / 2,
    paddingBottom: theme.spacing.unit / 2,
    paddingLeft: theme.spacing.unit,
    paddingRight: theme.spacing.unit,
    whiteSpace: 'nowrap'
  },
  title: {
    fontWeight: theme.typography.fontWeightRegular,
    display: 'inline',
    verticalAlign: 'middle'
  },
  titleColumn: {
    display: 'inline-block',
    boxSizing: 'border-box',
    paddingLeft: theme.spacing.unit,
    width: '80%'
  },
  column: {
    display: 'inline-block',
    textAlign: 'center',
    fontWeight: theme.typography.fontWeightRegular,
    fontSize: '90%',
    minWidth: 70
  }
});

class ReportHeaderRow extends React.PureComponent {

  getCells(config) {
    const { classes, columns, period, startPeriod, fiscalStartMonth } = this.props;
    const cells = [];
    const date = startPeriod ? parseDate(startPeriod) : '';
    for(let i=0; i < columns; i++) {
      const label = getPeriodLabel(period, date, i, fiscalStartMonth);
      cells.push(<div
        key={`data-cell-${i}`}
        className={classes.column}
        style={{
          width: config.columnWidth
        }}>
        { label }
      </div>);
    }
    return cells;
  }

  render() {

    const {classes, title, description, titleWidth} = this.props;

    return (
      <Consumer>
        {config =>
          <div className={classes.root}>
            <div className={classes.content}>
              <div className={classes.titleColumn} style={{width: titleWidth}}>
                <Typography variant="body1" className={classes.title}>{title}</Typography>
                {description && <HelpIcon text={description}/>}
              </div>
              {this.getCells(config)}
            </div>
            <Divider/>
          </div>
        }
      </Consumer>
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
  startPeriod: PropTypes.instanceOf(Date),
  period: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  fiscalStartMonth: PropTypes.number
};

ReportHeaderRow.defaultProps = {
  titleWidth: 200,
  columns: 0,
  period: 'yearly'
};

export default withStyles(styles)(ReportHeaderRow);
