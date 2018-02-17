import React                  from 'react';
import PropTypes              from 'prop-types';
import { connect }            from 'react-redux';
import { withStyles }         from 'material-ui/styles';
// Components
import Snackbar               from 'material-ui/Snackbar';
import { CircularProgress }   from 'material-ui/Progress';
import Header                 from 'containers/Header';
import { PageLayout, Sidebar, Content } from 'containers/PageLayout';
import { Panel, PanelHeader } from 'components/Panel';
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
    this.props.loadData();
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
      loading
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
          <PanelHeader title="Entity One" subtitle={() => (
            <span><BusinessIcon aria-label="Project" className="icon"/>Default Project</span>
          )} />
        </Panel>

        <PageLayout fluid>
          <Sidebar style={{marginTop: 20 }}>
            Assembly view
          </Sidebar>
          <Content style={{marginTop: 20, marginLeft: 20, marginRight: 20}}>
            Entity View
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
  loading: state.entities.loading,
  item: state.entities.item
});

const mapDispatchToProps = dispatch => {
  return {
    loadData: (id) => {
      dispatch(entityActions.getAllByProjectId(id));
    }
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(withStyles(styles1)(Entity));
