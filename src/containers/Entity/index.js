import React                      from 'react';
import PropTypes                  from 'prop-types';
import { inject, observer }       from 'mobx-react';
import { withStyles }             from 'material-ui/styles';

// Components
import Button                     from 'material-ui/Button';
import { CircularProgress }       from 'material-ui/Progress';
import Drawer, { DrawerSection }  from 'components/Drawer';
import Content                    from 'components/Content';
import Toolbar                    from 'material-ui/Toolbar';
import Typography                 from 'material-ui/Typography';
import Header                     from 'containers/Header';
import Assemblies                 from './components/Assemblies';

// import { Business as BusinessIcon } from 'material-ui-icons';

const styles = theme => ({
  root: {
    flexGrow: 1,
    height: '100%',
    zIndex: 1,
    overflow: 'hidden',
    position: 'relative',
    display: 'flex'
  },
  appBar: {
    zIndex: theme.zIndex.drawer + 1
  },
  content: theme.mixins.gutters({
    paddingTop: 25,
    paddingBottom: 25
  }),
  toolbar: {
    background: 'white',
    boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
    minHeight: theme.mixins.toolbar.minHeight
  },
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
  }
});

@inject('entityStore')
@observer
class Entity extends React.Component {

  state = {
    loading: false,
    assemblies: [],
    item: null
  };

  id = null;

  constructor(props) {
    super(props)
    this.id = this.props.match.params.entityId;
  }

  componentDidMount() {
    this.loadData(this.id);
  }

  componentWillReceiveProps(props) {
    if (props.match.params.entityId !== this.props.match.params.entityId) {
      this.loadData(props.match.params.entityId);
    }
  }

  loadData = (id) => {
    this.props.entityStore.getById(id);
  };

  onAddFlow = () => {

    console.log('Add new flow');
  };

  render() {

    const {
      classes,
      entityStore
    } = this.props;



    const entity = entityStore.item;

    const basePath = `/projects/${this.props.match.params.projectId}/entity/${this.props.match.params.entityId}`;

    return (
      <div className={classes.root}>

        <Header position="absolute" className={classes.appBar}>

          {/*<Panel square>*/}
          {/*<PanelHeader title={entity ? entity.name : '-'} subtitle={() => (*/}
          {/*<span><BusinessIcon aria-label="Project" className="icon"/>{entity ? entity.project.name : '-'}</span>*/}
          {/*)} />*/}
          {/*</Panel>*/}
        </Header>

        <Drawer variant="permanent">
          <DrawerSection>
            <Assemblies entityBasePath={basePath} entityId={this.id} />
          </DrawerSection>
        </Drawer>

        <Content>
          <Toolbar className={classes.toolbar}>
            <Typography variant="subheading" style={{ flex: 1 }}>{entity ? entity.project.name : 'Home'} > {entity ? entity.name : ''}</Typography>
            <Button variant="raised" color="primary" onClick={this.onAddFlow}>Add Flow</Button>
          </Toolbar>
          <div className={classes.content}>
            <Typography noWrap>{'Entity View'}</Typography>
          </div>
        </Content>

        { (entityStore.loading) &&
        <CircularProgress className={classes.buttonProgress} />
        }

      </div>
    );
  }
}

Entity.propTypes = {
  classes: PropTypes.object.isRequired
};

export default withStyles(styles)(Entity);
