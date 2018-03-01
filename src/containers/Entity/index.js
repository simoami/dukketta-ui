import React                  from 'react';
import PropTypes              from 'prop-types';
import { connect }            from 'react-redux';
import { withStyles }         from 'material-ui/styles';
// Components
import Snackbar               from 'material-ui/Snackbar';
import { CircularProgress }   from 'material-ui/Progress';
import Card                   from 'material-ui/Card';
import Header                 from 'containers/Header';
import { PageLayout, Sidebar, Content } from 'containers/PageLayout';
import { Panel, PanelHeader } from 'components/Panel';
import Assemblies             from './components/Assemblies';

import { entityActions }      from 'core/actions';
import { Business as BusinessIcon } from 'material-ui-icons';

const styles1 = theme => ({
  snackbar: {
    margin: 50 + theme.spacing.unit
  },
  snackbarContent: {
    background: '#00a2d3'
  },
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
  }
});

class Entity extends React.Component {

  componentDidMount() {
    this.props.loadData(this.props.match.params.entityId);
  }

  componentWillReceiveProps(props) {
    if (props.match.params.entityId !== this.props.match.params.entityId) {
      this.props.loadData(props.match.params.entityId);
    }
  }

  state = {
    snackbarOpen: false,
    loading: false,
    assemblies: [],
    item: null
  };

  handleSnackbarClose = (event, reason) => {

    if (reason === 'clickaway') {
      return;
    }
    this.setState({ open: false });
  };

  handleAddAssembly = () => {

    console.log('Add new assembly');
  };

  render() {

    const {
      classes,
      loading,
      entity
    } = this.props;

    const {
      snackbarOpen
    } = this.state;

    return (
      <div className={'container'}>

        <Header />

        <Snackbar
          message="Test"
          open={snackbarOpen}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
          autoHideDuration={6000} onClose={this.handleSnackbarClose}
          SnackbarContentProps={{ className: classes.snackbarContent }}
          className={classes.snackbar}
        />

        <Panel square>
          <PanelHeader title={entity ? entity.name : '-'} subtitle={() => (
            <span><BusinessIcon aria-label="Project" className="icon"/>{entity ? entity.project.name : '-'}</span>
          )} />
        </Panel>

        <PageLayout fluid>
          <Sidebar>

            <Assemblies entity={entity} />

          </Sidebar>
          <Content>

            <Card style={{height: 400, padding: 20, boxSizing: 'border-box'}}>
              Entity View
            </Card>

          </Content>

        </PageLayout>


        {(loading) &&
        <CircularProgress className={classes.buttonProgress} />
        }

      </div>
    );
  }
}

Entity.propTypes = {
  classes: PropTypes.object.isRequired
};

const mapStateToProps = (state) => ({
  assemblies: state.entities.items,
  entity: state.entities.item,
  loading: state.entities.loading
});

const mapDispatchToProps = dispatch => {
  return {
    loadData: (id) => {
      dispatch(entityActions.getById(id));
    }
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(withStyles(styles1)(Entity));
