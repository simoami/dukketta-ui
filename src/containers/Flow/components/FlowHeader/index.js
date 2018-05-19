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
  icon: {
    marginRight: theme.spacing.unit * 1.5,
    borderRadius: theme.spacing.unit * 2,
    width: 40,
    height: 28,
    textAlign: 'center',
    border: `1px solid ${theme.standards.colors.gray[300]}`,
    background: theme.palette.common.white,
    justifyContent: 'center'
  },
  title: {
    display: 'flex',
    alignItems: 'center'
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
            <Typography variant="title" className={classes.title}>
              <FlowLabel noLabel type={flow.type} className={classes.icon} />{flow.name}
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
