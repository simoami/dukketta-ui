import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';

import Typography             from '@material-ui/core/Typography';
import Divider                from '@material-ui/core/Divider';
import HelpIcon               from 'components/HelpIcon';
import FlowLabel              from 'components/FlowLabel';
import { FormattedNumber }    from 'react-intl';
import { Consumer }           from './ReportConfigContext';
import { Link }               from 'react-router-dom';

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
  title: {
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    width: 'calc(100% - 16px)',
    display: 'inline-block',
    verticalAlign: 'middle'
  },
  titleColumn: {
    display: 'inline-block',
    boxSizing: 'border-box'
  },
  column: {
    display: 'inline-block',
    textAlign: 'center',
    minWidth: 70
  }
});

const indentSpacing = 16;

class DataRow extends React.PureComponent {

  getCells(config) {
    const {classes, data} = this.props;
    return data.map((value, index) =>
      <div
        key={`data-cell-${index}`}
        className={classes.column}
        style={{
          width: config.columnWidth
        }}>
        <FormattedNumber format="currency-report-no-symbol" value={value} />
      </div>);
  }

  render() {

    const { classes, id, name, description, type, titleWidth, indent, children } = this.props;

    return (
      <Consumer>
        {config =>
          <div className={classes.root}>
            <div className={classes.content}>
              <div className={classes.titleColumn} style={{paddingLeft: indent * indentSpacing, width: titleWidth}}>
                <Typography variant="body2" className={classes.title}>
                  <Link to={`/flow/${id}`}><FlowLabel type={type}>{name || '–'}</FlowLabel></Link>
                </Typography>
                {description && <HelpIcon text={description} />}
              </div>
              {this.getCells(config)}
            </div>
            <Divider/>
            {children}
          </div>
        }
      </Consumer>
    );
  }
}

DataRow.propTypes = {
  classes: PropTypes.object.isRequired,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node
  ]),
  name: PropTypes.string.isRequired,
  type: PropTypes.oneOf(['inflow', 'outflow']).isRequired,
  titleWidth: PropTypes.number,
  description: PropTypes.string,
  indent: PropTypes.number,
  data: PropTypes.arrayOf(PropTypes.number)
};

DataRow.defaultProps = {
  indent: 1,
  titleWidth: 200,
  data: []
};

export default withStyles(styles)(DataRow);
