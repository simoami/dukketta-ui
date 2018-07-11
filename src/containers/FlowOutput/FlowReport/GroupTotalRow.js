import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';

import Typography             from '@material-ui/core/Typography';
import Tooltip                from '@material-ui/core/Tooltip';
import InfoOutlineIcon        from '@material-ui/icons/InfoOutline';
import { FormattedNumber }    from 'react-intl';

const styles = theme => ({
  root: {
    backgroundColor: theme.palette.primary.main,
    borderBottom: `1px solid ${theme.palette.primary.light}`,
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
    color: theme.palette.common.white,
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
    width: 70,
    fontWeight: theme.typography.fontWeightRegular,
    color: theme.palette.common.white
  }
});

class GroupTotalRow extends React.PureComponent {

  getCells() {
    const {classes, data} = this.props;
    return data.map((value, index) => <div key={`data-cell-${index}`} className={classes.column}>
      <FormattedNumber format="currency-report" value={value} />
    </div>);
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
      </div>
    );
  }
}

GroupTotalRow.propTypes = {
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

GroupTotalRow.defaultProps = {
  titleWidth: 200,
  data: []
};

export default withStyles(styles)(GroupTotalRow);