import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';

import Typography             from '@material-ui/core/Typography';
import Divider                from '@material-ui/core/Divider';
import HelpIcon               from 'components/HelpIcon';
import Currency               from 'components/Currency';

const styles = theme => ({
  root: {
    backgroundColor: theme.standards.colors.gray[50],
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
    fontWeight: theme.typography.fontWeightRegular,
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    width: '100%',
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
    fontWeight: theme.typography.fontWeightRegular,
    width: 70
  }

});

class SectionSubtotalRow extends React.PureComponent {

  getCells() {
    const {classes, data, currency} = this.props;
    return data.map((value, index) => <div key={`data-cell-${index}`} className={classes.column}>
      <Currency currency={currency} value={value} />
    </div>);
  }

  render() {

    const {classes, title, description, titleWidth} = this.props;

    return (
      <div className={classes.root}>
        <div className={classes.content}>
          <div className={classes.titleColumn} style={{width: titleWidth}}>
            <Typography variant="body1" className={classes.title}>{title}</Typography>
            {description && <HelpIcon text={description} />}
          </div>
          {this.getCells()}
        </div>
        <Divider/>
      </div>
    );
  }
}

SectionSubtotalRow.propTypes = {
  classes: PropTypes.object.isRequired,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node
  ]),
  title: PropTypes.string.isRequired,
  titleWidth: PropTypes.number,
  description: PropTypes.string,
  data: PropTypes.arrayOf(PropTypes.number),
  currency: PropTypes.oneOf(['usd', 'eur'])
};

SectionSubtotalRow.defaultProps = {
  titleWidth: 200,
  currency: 'usd',
  data: []
};

export default withStyles(styles)(SectionSubtotalRow);
