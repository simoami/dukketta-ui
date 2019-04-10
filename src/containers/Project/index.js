import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import {Field, Form, Formik}  from 'formik';
import { FormattedMessage }   from 'react-intl';
import { withStyles }         from '@material-ui/core/styles';
import { fieldToTextField }   from 'core/helpers/form';
import { ProjectSchema }      from 'core/helpers/validations';

// Components
import Button                 from '@material-ui/core/Button';
import Toolbar                from '@material-ui/core/Toolbar';
import CircularProgress       from '@material-ui/core/CircularProgress';
import MenuItem               from '@material-ui/core/MenuItem';
import AddIcon                from '@material-ui/icons/AddCircle';
import BusinessIcon           from '@material-ui/icons/Business';
import Grid                   from '@material-ui/core/Grid';
import TextField              from '@material-ui/core/TextField';
import ProjectModal           from 'containers/ProjectModal';
import Header                 from 'containers/Header';
import Content                from 'components/Content';
import ConfirmationDialog     from 'components/ConfirmationDialog';
import Breadcrumb, { BreadcrumbItem } from 'components/Breadcrumb';
import ProjectSidebar         from 'components/ProjectSidebar';
import MonthField             from 'components/MonthField';
import Loadable from 'react-loadable';

const EntityModal = Loadable({
  loader: () => import(/* webpackChunkName: "entity-modal" */ 'containers/EntityModal'),
  loading: () => null
});

const styles = theme => ({
  root: {
    height: '100%',
    zIndex: 1,
    overflow: 'hidden',
    position: 'relative',
    display: 'flex',
    alignItems: 'stretch',
    boxSizing: 'border-box'
  },
  content: theme.mixins.gutters({
    paddingTop: 25,
    paddingBottom: 25,
    [theme.breakpoints.up('md')]: {
      maxWidth: 700
    }
  }),
  leftIcon: {
    marginRight: theme.spacing.unit * 2
  },
  appBar: {
    zIndex: theme.zIndex.drawer + 1
  },
  toolbar: {
    background: 'white',
    boxShadow: '0 1px 0 rgba(0,0,0,0.04)',
    minHeight: theme.mixins.toolbar.minHeight,
    paddingLeft: theme.spacing.unit * 2,
    paddingRight: theme.spacing.unit * 2
  },
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
  },
  iconLeft: {
    marginRight: theme.spacing.unit / 2,
    marginTop: -theme.spacing.unit,
    marginBottom: -theme.spacing.unit
  },
  actionBar: {
    marginTop: theme.spacing.unit
  },
  button: {
    marginRight: theme.spacing.unit
  }
});

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  getProjectById: stores.projectStore.getById,
  updateProject: stores.projectStore.update,
  findEntities: stores.entityStore.getAllByProjectId,
  entityStore: stores.entityStore,
  loading: stores.projectStore.loading,
  project: stores.projectStore.item
});

@inject(mapStateToProps)
@observer
class Project extends React.Component {

  componentDidMount() {

    this.loadData(this.props.projectId);
    this.props.viewStore.hideLoadingMask();
  }

  componentDidUpdate(prevProps) {

    if (this.props.projectId !== prevProps.projectId) {
      this.loadData(this.props.projectId);
    }
  }

  loadData = (id) => {
    const { getProjectById, findEntities } = this.props;
    getProjectById(id);
    findEntities(id)
  };

  onShowCreateEntity = () => {

    this.props.viewStore.setSelected(null);
    this.props.viewStore.toggleCreateEntityDialog();
  };

  onConfirmCreateEditProject = (project) => {

    this.props.updateProject(project);
  };

  onConfirmCreateEditEntity = (entity) => {

    if (entity.id) {
      // todo Delete createDefaultAssembly from object on Edit
      this.props.entityStore.update(entity);
    } else {
      this.props.entityStore.create(entity);
    }
  };

  onBCProjectClick = event => {

    const { viewStore, projectStore } = this.props;
    projectStore.getAll();
    viewStore.toggleBreadcrumbProjectsContextMenu(event.currentTarget);
  };

  onBCProjectSelect = () => {

    this.props.viewStore.toggleBreadcrumbProjectsContextMenu(event.currentTarget);
  };

  onSubmit = (values, { setSubmitting }) => {
    const { createProject, updateProject } = this.props;
    (values.id ? updateProject : createProject)(values)
      .finally(
        () => {
          setSubmitting(false);
        }
      );
  };

  render() {

    const {
      classes,
      project,
      loading,
      viewStore
    } = this.props;

    const projectId = project && project.id;
    const initialValues =  ProjectSchema.cast(project || {});
    const yearCount = [1,3,5,10];

    return (
      <div className={classes.root}>

        <Header position="absolute" className={classes.appBar} sidebar={
          <ProjectSidebar projectId={projectId} />
        }>
        </Header>

        <Content topToolbar={(
          <Toolbar className={classes.toolbar}>
            <Breadcrumb style={{ flex: 1 }}>
              <BreadcrumbItem icon={<BusinessIcon/>} label={project ? project.name : ''} active />
            </Breadcrumb>
            <Button color="primary" onClick={this.onShowCreateEntity}><AddIcon className={classes.iconLeft}/>Add Entity</Button>
          </Toolbar>
        )}>
          <div className={classes.content}>
            { loading &&
              <CircularProgress color="inherit" className={classes.buttonProgress} />
            }

            <Formik
              initialValues={initialValues}
              enableReinitialize
              validationSchema={ProjectSchema}
              onSubmit={this.onSubmit}
            >
              {({ dirty, isValid, isSubmitting, setFieldValue, handleReset }) => (
                <Form>
                  <Grid container spacing={24}>
                    <Grid item xs={12} md={6}>
                      <Field name="name">
                        {props => (
                          <TextField
                            fullWidth
                            autoFocus
                            margin="none"
                            label="Name"
                            placeholder="Give the project a name"
                            {...fieldToTextField(props)}
                          />)
                        }
                      </Field>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Field name="description">
                        {props => (
                          <TextField
                            fullWidth
                            multiline
                            rowsMax={4}
                            margin="none"
                            label="Description"
                            placeholder="Optionally give a description"
                            {...fieldToTextField(props)}
                          />
                        )}
                      </Field>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Field name="forecastYears">
                        {props => (
                          <TextField
                            type="number"
                            select
                            fullWidth
                            margin="none"
                            label="Years to forecast"
                            placeholder=""
                            {...fieldToTextField(props)}
                          >
                            {
                              yearCount.map((year) => (
                                <MenuItem key={'year-option-' + year} value={year}><FormattedMessage id="flows.pricing.years.unit" values={{ count: year }}/></MenuItem>
                              ))
                            }
                          </TextField>
                        )}
                      </Field>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Field name="startPeriod">
                        {props => (
                          <MonthField
                            fullWidth
                            margin="none"
                            label="Starting Period"
                            {...fieldToTextField(props)}
                            onChange={(e) => setFieldValue('startPeriod', e.target.value ? e.target.value.stringValue : null )}
                          />
                        )}
                      </Field>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Field name="currency">
                        {props => (
                          <TextField
                            select
                            fullWidth
                            margin="none"
                            label="Currency"
                            {...fieldToTextField(props)}
                          >
                            <MenuItem value="usd">USD - US Dollars</MenuItem>
                            <MenuItem value="eur">EUR - Euros</MenuItem>
                          </TextField>
                        )}
                      </Field>
                    </Grid>
                    <Grid item xs={12} className={classes.actionBar}>

                      <Button className={classes.button} color="primary" onClick={handleReset} disabled={!dirty || isSubmitting}>
                        <FormattedMessage id="common.actions.reset" />
                      </Button>
                      <Button className={classes.button} variant="contained" color="primary" type="submit" disabled={!isValid || !dirty || isSubmitting}>
                        { isSubmitting ?
                          <CircularProgress color="inherit" size={24} className={classes.buttonProgress} /> :
                          <FormattedMessage id="common.actions.save" />
                        }
                      </Button>

                    </Grid>
                  </Grid>
                </Form>
              )}
            </Formik>
          </div>
        </Content>

        <ConfirmationDialog
          title={`Remove '${viewStore.selectedName}'?`}
          subheading={'Are you sure you want to remove this item?'}
          destructive={true}
          open={viewStore.isDeleteProjectPromptShown}
          onClose={() => viewStore.toggleDeleteProjectPrompt()}
          onConfirm={() => this.props.projectStore.destroy(viewStore.selected)}
        />

        <ProjectModal
          fullWidth
          project={viewStore.selected}
          open={viewStore.isCreateProjectDialogShown}
          onClose={() => viewStore.toggleCreateProjectDialog()}
          onConfirm={this.onConfirmCreateEditProject}
        />

        <EntityModal
          key={`entity-modal-${viewStore.selected && viewStore.selected.id}`}
          fullWidth
          entity={viewStore.selected}
          projectId={projectId}
          open={viewStore.isCreateEntityDialogShown}
          onClose={() => viewStore.toggleCreateEntityDialog()}
        />

      </div>
    );
  }
}

Project.propTypes = {
  classes: PropTypes.object.isRequired
};

export default withStyles(styles)(Project);
