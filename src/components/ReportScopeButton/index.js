import React from 'react';
import classNames from 'classnames';
// import { FormattedMessage } from 'react-intl';
import { withStyles } from '@material-ui/core/styles';
import Chip from '@material-ui/core/Chip';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import PropTypes from 'prop-types';
import Fade from '@material-ui/core/Fade';
import Popover from '@material-ui/core/Popover';
import Typography from '@material-ui/core/Typography';
import Divider from '@material-ui/core/Divider';

const styles = theme => ({
  root: {
    '&.active': {
      background: theme.palette.primary.main[500],
      color: theme.palette.common.white,
      '& svg': {
        fill: theme.palette.common.white
      }
    }
  },
  container: {
    margin: theme.spacing(1, 0),
    minWidth: 100
  },
  options: {
    overflow: 'auto',
    maxHeight: 300
  },
  button: {
    display: 'flex',
    border: 0,
    margin: theme.spacing(0.5, 2)
  },
  label: {
    lineHeight: '32px',
    padding: theme.spacing(0, 1)
  },
  divider: {
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(1)
  }
});

class ReportScopeButton extends React.Component {
  state = {
    anchorEl: null
  };

  onClick = event => {
    this.setState({ anchorEl: event.currentTarget });
  };

  onClose = () => {
    this.setState({ anchorEl: null });
  };

  onSet = period => () => {
    this.onClose();
    if (this.props.onSet) {
      this.props.onSet(period);
    }
  };

  getValues() {
    const periods = [
      { value: 'yearly', label: 'Yearly' },
      { value: 'quarterly', label: 'Quarterly' },
      { value: 'monthly', label: 'Monthly' },
      { value: '--' }
    ];

    const { startYear, years } = this.props;

    for (let i = 0; i < years; i++) {
      periods.push({
        value: i + 1,
        label: startYear > 0 ? startYear + i : `Y${i + 1}`
      });
    }
    return periods;
  }

  render() {
    const { classes, className, value, values = [] } = this.props;
    const { anchorEl } = this.state;

    const selected = values.find(v => v.id === value);

    return (
      <React.Fragment>
        <Chip
          label={selected ? selected.name : 'Entire Project'}
          variant={anchorEl ? 'default' : 'outlined'}
          color={anchorEl ? 'primary' : 'default'}
          className={classNames(classes.root, { active: anchorEl }, className)}
          deleteIcon={<ExpandMoreIcon />}
          onClick={this.onClick}
          onDelete={this.onClick}
        />
        <Popover
          open={Boolean(anchorEl)}
          anchorEl={anchorEl}
          onClose={this.onClose}
          anchorOrigin={{ horizontal: 'left', vertical: 'bottom' }}
          transformOrigin={{ horizontal: 'left', vertical: 'top' }}
          TransitionComponent={Fade}
        >
          <div className={classes.container}>
            <Typography variant="caption" className={classes.label}>
              Select scope
            </Typography>
            <div className={classes.options}>
              <Chip
                label="Entire Project"
                className={classes.button}
                variant={!selected ? 'default' : 'outlined'}
                color={!selected ? 'primary' : 'default'}
                size="small"
                onClick={this.onSet(null)}
              />
              <Divider className={classes.divider} />
              {values.map((data, index) => {
                if (data.value === '--') {
                  return (
                    <Divider
                      key={`period-button-${index}`}
                      className={classes.divider}
                    />
                  );
                }
                const selected = data.id === value;
                return (
                  <Chip
                    key={`period-button-${index}`}
                    label={data.name}
                    className={classes.button}
                    variant={selected ? 'default' : 'outlined'}
                    color={selected ? 'primary' : 'default'}
                    size="small"
                    onClick={this.onSet(data.id)}
                  />
                );
              })}
            </div>
          </div>
        </Popover>
      </React.Fragment>
    );
  }
}

ReportScopeButton.propTypes = {
  classes: PropTypes.object.isRequired,
  className: PropTypes.string,
  label: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  values: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
      name: PropTypes.string
    })
  ),
  onClose: PropTypes.func,
  onSet: PropTypes.func
};

export default withStyles(styles)(ReportScopeButton);
