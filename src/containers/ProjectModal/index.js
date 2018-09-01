import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { copy }               from 'core/helpers/common';
import {FormattedMessage, injectIntl} from 'react-intl';
import {compose}              from 'recompose';
import { withStyles }         from '@material-ui/core/styles';
import withMobileDialog       from '@material-ui/core/withMobileDialog';

// Components
import Dialog                 from '@material-ui/core/Dialog';
import DialogContent          from '@material-ui/core/DialogContent';
import DialogActions          from '@material-ui/core/DialogActions';
import DialogTitle            from '@material-ui/core/DialogTitle';
import Button                 from '@material-ui/core/Button';
import Grid                   from '@material-ui/core/Grid';
import TextField              from '@material-ui/core/TextField';
import CircularProgress       from '@material-ui/core/CircularProgress';
import InputAdornment         from '@material-ui/core/InputAdornment';
import MenuItem               from '@material-ui/core/MenuItem';
import NotificationBar        from 'components/NotificationBar';
import MonthPicker            from 'components/MonthPicker';
import DateRangeIcon          from '@material-ui/icons/DateRange';

const styles = theme => ({
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
  },
  pickerIcon: {
    color: theme.standards.colors.gray[500]
  }
});

const mapStateToProps = stores => ({
  projectStore: stores.projectStore,
  viewStore: stores.viewStore,
  creating: stores.projectStore.creating,
  updating: stores.projectStore.updating,
  error: stores.projectStore.error
});

@inject(mapStateToProps)
@observer
class ProjectModal extends React.Component {

  state = {
    project: {},
    creating: false,
    updating: false,
    open: false,
    monthPickerAnchorEl: null
  };

  componentDidUpdate() {

    if (this.props.open && !this.state.open) {
      this.onClose();
    }
  }

  static getDerivedStateFromProps(nextProps, prevState) {

    const open = !!(prevState && prevState.open);
    if (nextProps.open && !open) {
      // just opening dialog, so copy attributes from passed external prop
      const project = Object.assign({},
        copy(nextProps.project, ['id', 'name', 'description', 'startPeriod', 'currency', 'userId'])
      );
      if (!project.id) {
        // project.startPeriod = `${new Date().getFullYear()+1}-01-01`; // default to next year
        project.startPeriod = '';
        project.currency = 'usd';
      }
      return {
        project,
        open: nextProps.open
      };
    }

    if ((prevState.creating && !nextProps.creating) || (prevState.updating && !nextProps.updating)) {
      // transfer a change in creating or updating over to open
      return {
        open: false,
        creating: nextProps.creating,
        updating: nextProps.updating
      };
    }
    if (nextProps.open != open || nextProps.creating != prevState.creating || nextProps.updating != prevState.updating) {
      // case when open is set to false
      return {
        open: nextProps.open,
        creating: nextProps.creating,
        updating: nextProps.updating
      };
    }
    return null;
  }

  onChange = name => ({ target: { value } }) => {
    const newState = Object.assign({}, this.state);
    if (name === 'startPeriod') {
      const dateString = value ? new Date(value.year, value.month, 1).toISOString() : '';
      newState.project.startPeriod = dateString.split('T')[0];
    } else {
      newState.project[name] = value;
    }
    this.setState(newState);
  };

  onConfirm = () => {
    this.props.onConfirm(this.state.project);
    this.state = { project: {}, open: false };
  };

  onClose = () => {
    this.props.onClose();
    this.state = { project: {}, open: false };
  };

  onMonthPickerClick = event => {
    this.setState({
      monthPickerAnchorEl: event.currentTarget
    });
  };

  onMonthPickerClose = () => {
    this.setState({
      monthPickerAnchorEl: null
    });
  };
  onMonthFieldKeyDown = event => {
    // 'space', 'up', 'down'
    if ([32, 38, 40].indexOf(event.keyCode) !== -1) {
      event.preventDefault();
      this.onMonthPickerClick(event)
    }
  };



  render() {

    /* eslint-disable no-unused-vars */
    const {
      classes,
      project,
      open,
      creating,
      updating,
      error,
      intl,
      onClose,
      onConfirm,
      projectStore,
      viewStore,
      ...props
    } = this.props;

    const { project: { id, name, description, startPeriod, currency }, monthPickerAnchorEl } = this.state;
    const formattedPeriod = startPeriod ? intl.formatDate(new Date(startPeriod), {year: 'numeric', month: 'short'}) : '';
    return (
      <Dialog
        open={open}
        modal="true"
        aria-labelledby="add-edit-project-dialog"
        onClose={this.onClose}
        {...props}
      >
        <DialogTitle>Add Project</DialogTitle>
        { error &&
        <NotificationBar type="error" message={ String(error) } effect="scale" />
        }
        <DialogContent>
          <Grid container spacing={24}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                autoFocus
                margin="none"
                label="Name"
                placeholder="Give the project a name"
                value={ name || '' }
                onChange={this.onChange('name')}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                multiline
                rowsMax={4}
                margin="none"
                label="Description"
                placeholder="Optionally give a description"
                // InputLabelProps={{ shrink: true }}
                value={ description || '' }
                onChange={this.onChange('description')}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                margin="none"
                label="Starting Period"
                value={ formattedPeriod }
                InputLabelProps={{shrink: true}}
                InputProps={{
                  //readOnly: true,
                  endAdornment: <InputAdornment position="end"><DateRangeIcon className={classes.pickerIcon} /></InputAdornment>
                }}
                aria-owns={monthPickerAnchorEl ? 'month-picker' : null}
                aria-haspopup="true"
                onClick={this.onMonthPickerClick}
                onKeyDown={this.onMonthFieldKeyDown}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                select
                fullWidth
                margin="none"
                label="Currency"
                value={ currency || '' }
                onChange={this.onChange('currency')}
              >
                <MenuItem value="usd">USD - US Dollars</MenuItem>
                <MenuItem value="eur">EUR - Euros</MenuItem>
              </TextField>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button color="primary" onClick={this.onClose}>
            <FormattedMessage id="common.actions.cancel" />
          </Button>
          <Button variant="contained" color="primary" onClick={this.onConfirm} disabled={creating || updating}>
            { creating || updating ?
              <CircularProgress color="inherit" size={24} className={classes.buttonProgress} /> :
              id ? <FormattedMessage id="common.actions.save" /> : <FormattedMessage id="common.actions.create" />
            }
          </Button>
        </DialogActions>
        <MonthPicker
          id="month-picker"
          open={Boolean(monthPickerAnchorEl)}
          anchorEl={monthPickerAnchorEl}
          year={new Date(startPeriod).getFullYear()}
          month={new Date(startPeriod).getMonth() + 1}
          onClose={this.onMonthPickerClose}
          onSet={value => {
            this.onChange('startPeriod')({ target: { value }});
            this.onMonthPickerClose();
          }}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'center'
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'center'
          }}
        />

      </Dialog>
    );
  }
}

ProjectModal.propTypes = {
  project: PropTypes.object,
  open: PropTypes.bool,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired
};

export default compose(
  withStyles(styles),
  injectIntl,
  withMobileDialog()
)(ProjectModal);
