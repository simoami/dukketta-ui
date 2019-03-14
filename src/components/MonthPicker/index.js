import React from 'react';
import PropTypes from 'prop-types';
import { FormattedMessage } from 'react-intl';
import { withStyles } from '@material-ui/core/styles';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import Popover from '@material-ui/core/Popover';
import IconButton from '@material-ui/core/IconButton';
import ArrowDownwardIcon from '@material-ui/icons/ArrowDownward';
import ArrowUpwardIcon from '@material-ui/icons/ArrowUpward';

const styles = theme => ({
  container: {
    margin: theme.spacing.unit * 2
  },
  yearContainer: {
    display: 'flex',
    alignItems: 'center',
    paddingBottom: theme.spacing.unit * 2
  },
  yearButton: {
    width: 40,
    height: 40
  },
  yearLabel: {
    fontSize: 16,
    fontWeight: theme.typography.fontWeightMedium,
    flex: 1,
    paddingLeft: theme.spacing.unit * 2
  },
  monthContainer: {
    boxSizing: 'border-box',
    width: 292
  },
  monthButton: {
    textTransform: 'none',
    boxShadow: 'none',
    fontSize: 13,
    width: 40,
    height: 40,
    fontWeight: theme.typography.fontWeightRegular,
    margin: `0 12px ${theme.spacing.unit * 2}px 0`,
    '&:nth-child(4n+4)': {
      marginRight: 0
    }
  },
  actionBar: {
    display: 'flex',
    justifyContent: 'flex-end'
  }
});

const yearSelector = ({ classes, year, onPrevious, onNext }) => {
  return (
    <div className={classes.yearContainer}>
      <Typography variant="body1" className={classes.yearLabel}>{year}</Typography>
      <div className={classes.yearLeftIcon}>
        <IconButton className={classes.yearButton} onClick={onPrevious}>
          <ArrowDownwardIcon />
        </IconButton>
      </div>
      <div className={classes.yearRightIcon}>
        <IconButton className={classes.yearButton} onClick={onNext}>
          <ArrowUpwardIcon />
        </IconButton>
      </div>
    </div>
  );
};
const monthSelector = ({ classes, month, year, prevYear, monthLabels, onSelect }) => {

  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth() + 1;


  return (
    <div className={classes.monthContainer}>
      {monthLabels.map((monthLabel, index) => {
        const current = year === currentYear && (index + 1) === currentMonth;
        const selected = year === prevYear && month === (index + 1);
        return (
          <Button
            key={`month-button-${index}`}
            className={classes.monthButton}
            variant={selected ? 'contained' : 'text'}
            color={selected ? 'primary' : (current ? 'secondary' : 'default')}
            size="small"
            onClick={() => onSelect(index + 1)}
          >
            {monthLabel}
          </Button>
        );
      })}
    </div>
  );
};

const YearSelector = withStyles(styles)(yearSelector);
const MonthSelector = withStyles(styles)(monthSelector);

class MonthPicker extends React.Component {
  state = {
    year: null,
    month: null
  };

  static getDerivedStateFromProps(nextProps, prevState) {
    const newState = {};

    if (!prevState.month) {
      if (nextProps.month) {
        newState.month = nextProps.month;
      } else {
        newState.month = new Date().getMonth() + 1;
      }
    }
    if (!prevState.year) {
      if (nextProps.year) {
        newState.year = nextProps.year;
      } else {
        newState.year = new Date().getFullYear();
      }
    }
    return newState;
  }

  onPreviousYear = () => {
    this.setState(({ year }) => this.setState({ year: year - 1 }));
  };

  onNextYear = () => {
    this.setState(({ year }) => this.setState({ year: year + 1 }));
  };

  onSelectMonth = month => {
    this.setState({ month });
    this.onSet(month);
  };

  onClose = () => {
    if (this.props.onClose) {
      this.props.onClose();
    }
  };

  onClear = () => {
    if (this.props.onSet) {
      this.props.onSet(null);
    }
  };

  onSet = month => {
    if (this.props.onSet) {
      const { year } = this.state;
      const stringValue = `${year}-${month > 9 ? month : '0' + month}-01`;
      this.props.onSet({ month, year, stringValue });
    }
  };

  render() {
    const { classes, open, anchorEl, anchorOrigin, transformOrigin } = this.props;
    const { year, month } = this.state;

    const monthLabels = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec'
    ];

    return (
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={this.onClose}
        anchorOrigin={anchorOrigin}
        transformOrigin={transformOrigin}
      >
        <div className={classes.container}>
          <YearSelector year={year} onPrevious={this.onPreviousYear} onNext={this.onNextYear} />
          <MonthSelector month={month} year={year} prevYear={this.props.year} monthLabels={monthLabels} onSelect={this.onSelectMonth} />
          <div className={classes.actionBar}>
            <Button onClick={this.onClear} color="primary">
              <FormattedMessage id="common.actions.clear" />
            </Button>
          </div>
        </div>
      </Popover>
    );
  }
}

MonthPicker.propTypes = {
  classes: PropTypes.object.isRequired,
  month: PropTypes.number,
  year: PropTypes.number,
  onClose: PropTypes.func,
  onSet: PropTypes.func
};

export default withStyles(styles)(MonthPicker);
