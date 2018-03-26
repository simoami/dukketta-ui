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
    paddingTop: 12,
    paddingBottom: 12
  }),
  left: {
    flex: 1
  },
  title: {
    display: 'flex'
  },
  inflow: {
    color: theme.standards.colors.natural.darkGreen,
    marginRight: theme.spacing.unit / 2
  },
  outflow: {
    color: theme.standards.colors.natural.lightRed,
    marginRight: theme.spacing.unit / 2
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
          <Typography variant="subheading" className={classes.title}>
            { flow && flow.type === 'inflow' && (<InflowIcon className={classes.inflow}/>) }
            { flow && flow.type === 'outflow' && (<OutflowIcon className={classes.outflow}/>) }
            {flow && flow.name}
          </Typography>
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
