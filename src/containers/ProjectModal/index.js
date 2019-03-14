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
import MenuItem               from '@material-ui/core/MenuItem';
// import Typography             from '@material-ui/core/Typography';
import MonthField             from 'components/MonthField';
// import TemplateList           from './components/TemplateList';

const styles = () => ({
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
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
    template: null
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
      newState.project.startPeriod = value.stringValue
    } else {
      newState.project[name] = value;
    }
    this.setState(newState);
  };

  onConfirm = () => {
    const { project, template } = this.state;
    const data = Object.assign({ templateId: template && template.id }, project);
    this.props.onConfirm(data);
    this.state = { project: {}, template: {}, open: false };
  };

  onClose = () => {
    this.props.onClose();
    this.state = { project: {}, open: false };
  };

  onSelectTemplate = template => {

    const newState = { template };
    if (template && template.data) {
      const { project } = this.state;
      const data = JSON.parse(atob(template.data));
      newState.project = Object.assign({}, project);
      newState.project.name = data.name;
      newState.project.description = data.description;
      newState.project.currency = data.currency;
    }
    this.setState(newState);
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

    const { project: { id, name, description, startPeriod, currency } } = this.state;
    return (
      <Dialog
        open={open}
        modal="true"
        aria-labelledby="add-edit-project-dialog"
        onClose={this.onClose}
        {...props}
      >
        <DialogTitle><FormattedMessage id="projects.addProject.title" /></DialogTitle>
        {/*{ error &&*/}
        {/*<NotificationBar type="error" message={ String(error) } effect="scale" />*/}
        {/*}*/}
        <DialogContent>
          <Grid container spacing={24}>
            {/*{!id &&*/}
            {/*  <Grid item xs={12}>*/}
            {/*    <Typography component="p" paragraph>*/}
            {/*      Start from scratch or select a project template*/}
            {/*    </Typography>*/}
            {/*    <TemplateList onSelect={this.onSelectTemplate}/>*/}
            {/*  </Grid>*/}
            {/*}*/}
            {/*{!id &&*/}
            {/*  <Grid item xs={12}>*/}
            {/*    <Typography variant="h6" className={classes.sectionTitle}>*/}
            {/*      <FormattedMessage id="projects.addProject.properties.title"/>*/}
            {/*    </Typography>*/}
            {/*  </Grid>*/}
            {/*}*/}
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
              <MonthField
                fullWidth
                margin="none"
                label="Starting Period"
                value={ startPeriod }
                onChange={this.onChange('startPeriod')}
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
