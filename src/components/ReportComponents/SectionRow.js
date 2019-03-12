import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';

import Typography             from '@material-ui/core/Typography';
import Divider                from '@material-ui/core/Divider';
import HelpIcon               from 'components/HelpIcon';
import Currency               from 'components/Currency';
import { Consumer }           from './ReportConfigContext';

const styles = theme => ({
  root: {
    display: 'table'
  },
  content: {
    backgroundColor: theme.standards.colors.gray[200],
    paddingTop: theme.spacing.unit,
    paddingBottom: theme.spacing.unit,
    paddingLeft: theme.spacing.unit,
    paddingRight: theme.spacing.unit,
    whiteSpace: 'nowrap'
  },
  title: {
    textTransform: 'uppercase',
    fontWeight: theme.typography.fontWeightRegular,
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    width: '100%',
    display: 'inline-block',
    verticalAlign: 'middle'
  },
  titleColumn: {
    display: 'inline-block',
    boxSizing: 'border-box',
    paddingLeft: theme.spacing.unit
  },
  column: {
    display: 'inline-block',
    textAlign: 'center',
    minWidth: 70
  }
});

class SectionRow extends React.PureComponent {

  getCells(config) {
    const {classes, data} = this.props;
    return data.map((value, index) =>
      <div
        key={`data-cell-${index}`}
        className={classes.column}
        style={{
          width: config.columnWidth
        }}>
        <Currency currency={config.currency} value={value} noDecimals />
      </div>);
  }

  render() {

    const {classes, children, title, description, titleWidth} = this.props;

    return (
      <Consumer>
        {config =>
          <div className={classes.root}>
            <div className={classes.content}>
              <div className={classes.titleColumn} style={{width: titleWidth}}>
                <Typography variant="body2" className={classes.title}>
                  {title}
                  {description && <HelpIcon text={description}/>}
                </Typography>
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

SectionRow.propTypes = {
  classes: PropTypes.object.isRequired,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node
  ]),
  title: PropTypes.string.isRequired,
  titleWidth: PropTypes.number,
  description: PropTypes.string,
  data: PropTypes.arrayOf(PropTypes.number)
};

SectionRow.defaultProps = {
  titleWidth: 200,
  data: []
};

export default withStyles(styles)(SectionRow);
