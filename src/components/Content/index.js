import React                from 'react';
import PropTypes            from 'prop-types';
import { withStyles }       from '@material-ui/core/styles';
import classnames           from 'classnames';
import ScrollView           from 'components/ScrollView';

/* component styles */
const styles = theme => ({
  root: {
    height: '100%',
    flexGrow: 1,
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: theme.palette.background.default,
    minWidth: 0 // So the Typography noWrap works
  },
  gutters: theme.mixins.gutters(),
  toolbar: {
    minHeight: theme.mixins.toolbar.minHeight,
    position: 'relative'
  },
  scrollView: {
    flex: 1,
    boxSizing: 'border-box',
    '-webkit-overflow-scrolling': 'touch'
  },
  shadow: {
    boxShadow: '0 2px 4px rgba(0,0,0,0.04)',
    zIndex: 1
  }
});


class Content extends React.PureComponent {

  state = {
    hasShadow: false
  };

  onScroll = (pos) => {

    const hasShadow = pos > 0;
    if (this.props.topToolbar && this.state.hasShadow !== hasShadow) {
      this.setState({ hasShadow });
    }
  };

  render() {

    const {children, classes, topToolbar, ...props} = this.props;

    const hasShadow =  topToolbar && this.state.hasShadow;

    return (
      <main className={classes.root} {...props}>
        <div className={classes.toolbar} />
        { topToolbar &&
          <div className={classnames({[classes.toolbar]: true, [classes.shadow]: hasShadow})}>
            {topToolbar}
          </div>
        }
        <ScrollView className={classes.scrollView} onScroll={this.onScroll}>
          {children}
        </ScrollView>
      </main>
    );
  }
}

Content.propTypes = {
  classes: PropTypes.object.isRequired,
  topToolbar: PropTypes.object
};

Content.defaultProps = {};

export default withStyles(styles)(Content);
