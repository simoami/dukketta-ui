import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';

import Typography             from '@material-ui/core/Typography';
import Divider             from '@material-ui/core/Divider';
import Tooltip                from '@material-ui/core/Tooltip';
import InfoOutlineIcon        from '@material-ui/icons/InfoOutline';
import { FormattedNumber }    from 'react-intl';

const styles = theme => ({
  root: {
    display: 'table'
  },
  content: {
    backgroundColor: theme.standards.colors.gray[200],
    paddingTop: theme.spacing.unit,
    paddingBottom: theme.spacing.unit,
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
    textTransform: 'uppercase',
    fontSize: '90%',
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
    width: 70
  }
});

class SectionRow extends React.PureComponent {

  getCells() {
    const {classes, data} = this.props;
    return data.map((value, index) => <div key={`data-cell-${index}`} className={classes.column}>
      <FormattedNumber format="currency-report-no-symbol" value={value} />
    </div>);
  }

  render() {

    const {classes, children, title, description, titleWidth} = this.props;

    return (
      <div className={classes.root}>
        <div className={classes.content}>
          <div className={classes.titleColumn} style={{width: titleWidth}}>
            <Typography variant="subheading" className={classes.title}>
              {title}
              {description &&
              <Tooltip classes={{popper: classes.tooltip}} placement="top" title={description}>
                <InfoOutlineIcon className={classes.infoTip}/>
              </Tooltip>
              }
            </Typography>
          </div>
          {this.getCells()}
        </div>
        <Divider/>
        {children}
      </div>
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