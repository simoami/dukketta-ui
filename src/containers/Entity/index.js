import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from 'material-ui/styles';

// Components
import { CircularProgress }   from 'material-ui/Progress';
import Card                   from 'material-ui/Card';
import Header                 from 'containers/Header';
import { PageLayout, Sidebar, Content } from 'containers/PageLayout';
import { Panel, PanelHeader } from 'components/Panel';
import Assemblies             from './components/Assemblies';

import { Business as BusinessIcon } from 'material-ui-icons';

const styles = () => ({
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

  componentDidMount() {
    this.loadData(this.props.match.params.entityId);
  }

  componentWillReceiveProps(props) {
    if (props.match.params.entityId !== this.props.match.params.entityId) {
      this.loadData(props.match.params.entityId);
    }
  }

  loadData = (id) => {
    this.props.entityStore.getById(id);
  };

  handleAddAssembly = () => {

    console.log('Add new assembly');
  };

  render() {

    const {
      classes,
      entityStore
    } = this.props;

    const entity = entityStore.item;

    return (
      <div className={'container'}>

        <Header />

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
