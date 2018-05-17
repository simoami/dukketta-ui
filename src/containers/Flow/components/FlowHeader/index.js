import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer } from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';

// Components
import Typography             from '@material-ui/core/Typography';
import FlowLabel              from 'components/FlowLabel';

const styles = theme => ({
  root: theme.mixins.gutters({
    paddingTop: 12,
    paddingBottom: 12
  }),
  left: {
    flex: 1
  },
  title: {
    display: 'flex'
  }
});

const mapStateToProps = stores => ({
  flowStore: stores.flowStore,
  flow: stores.flowStore.item
});

@inject(mapStateToProps)
@observer
class FlowHeader extends React.Component {

  render() {

    const { classes, flow } = this.props;

    return (
      <div className={classes.root}>
        <div className={classes.left}>
          {flow &&
            <Typography variant="subheading" className={classes.title}>
              <FlowLabel type={flow.type}>{flow.name}</FlowLabel>
            </Typography>
          }
          </div>
      </div>
    );
  }

}

FlowHeader.propTypes = {
  classes: PropTypes.object.isRequired,
  flow: PropTypes.object
};

export default withStyles(styles)(FlowHeader);
