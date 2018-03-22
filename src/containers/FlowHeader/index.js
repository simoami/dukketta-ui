import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer } from 'mobx-react';
import { withStyles }         from 'material-ui/styles';

// Components
import Typography                 from 'material-ui/Typography';
import InflowIcon             from 'components/SvgIcons/Inflow';
import OutflowIcon            from 'components/SvgIcons/Outflow';

const styles = theme => ({
  root: theme.mixins.gutters({
    paddingTop: 16,
    paddingBottom: 16
  }),
  left: {
    flex: 1
  },
  inflow: {
    color: theme.standards.colors.natural.darkGreen,
    width: '0.8em',
    height: '0.8em'
  },
  outflow: {
    color: theme.standards.colors.natural.lightRed,
    width: '0.8em',
    height: '0.8em'
  },
  flowType: {
    fontSize: '0.2rem',
    display: 'flex',
    alignItems: 'center',
    marginLeft: -2,
    textTransform: 'uppercase'
  }
});

const mapStateToProps = stores => ({
  flowStore: stores.flowStore,
  flow: stores.flowStore.item
});

@inject(mapStateToProps)
@observer
class FlowHeader extends React.Component {

  id = null;

  render() {

    const { classes, flow } = this.props;

    return (
      <div className={classes.root}>
        <div className={classes.left}>
          <div className={classes.flowType}>
            { flow && flow.type === 'inflow' && (<InflowIcon className={classes.inflow}/>) }
            { flow && flow.type === 'outflow' && (<OutflowIcon className={classes.outflow}/>) }
            { flow && flow.type }
          </div>
          <Typography variant="subheading">{flow && flow.name}</Typography>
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
