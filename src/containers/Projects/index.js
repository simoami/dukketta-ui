import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer } from 'mobx-react';
import { withStyles }         from 'material-ui/styles';
// Components
import Button                 from 'material-ui/Button';
import { CircularProgress }   from 'material-ui/Progress';
import Header                 from 'containers/Header';
import { PageLayout, Content } from 'containers/PageLayout';
import { Panel, PanelHeader } from 'components/Panel';
import ProjectList            from './components/ProjectList';

const styles1 = () => ({
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
  }
});

@inject('projectStore')
@observer
class Projects extends React.Component {

  componentDidMount() {
    this.loadData();
  }

  handleAddProject = () => {

    console.log('Add new project');
  };

  loadData = () => {
    this.props.projectStore.getAll();
  };
  onDeleteProject = item => {
    this.props.projectStore.deleteProject(item);
  };
  onDeleteEntity = item => {
    this.props.projectStore.deleteProjectEntity(item)
  };


  render() {

    const {
      classes,
      projectStore
    } = this.props;

    return (
      <div className={'container'}>

        <Header />

        <Panel square>
          <PanelHeader title="Projects">
            <Button variant="raised" color="primary" onClick={this.handleAddProject}>Add Project</Button>
          </PanelHeader>
        </Panel>

        <PageLayout fluid>
          <Content>
              <ProjectList
                projects={projectStore.items.toJS()}
                loadData={this.loadData}
                onDeleteProject={this.onDeleteProject}
                onDeleteEntity={this.onDeleteEntity}
              />
          </Content>
        </PageLayout>

        {(projectStore.loading || projectStore.creating || projectStore.updating || projectStore.deleting) &&
          <CircularProgress className={classes.buttonProgress} />
        }
      </div>
    );
  }
}

Projects.propTypes = {
  classes: PropTypes.object.isRequired
};

export default withStyles(styles1)(Projects);
