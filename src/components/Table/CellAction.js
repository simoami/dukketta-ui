import React from 'react';
import PropTypes from 'prop-types';
import IconButton                       from '@material-ui/core/IconButton';
import { withStyles }         from '@material-ui/core/styles';
import { classnames }         from 'core/helpers/common';

const styles = theme => ({
  button: {
    width: theme.spacing.unit * 4,
    height: theme.spacing.unit * 4
    //marginRight: -theme.spacing.unit * 3/2
  },
  action: {
    float: 'right',
    top: '50%',
    position: 'relative',
    transform: 'translateY(-50%)'
  },
  actionLast: {
    marginRight: -theme.spacing.unit
  }
});

const CellActionShape = {
  icon: PropTypes.element.isRequired,
  callback: PropTypes.func,
  actions: PropTypes.arrayOf(
    PropTypes.shape({
      text: PropTypes.string,
      callback: PropTypes.func
    })
  )
};

class CellAction extends React.Component {
  static propTypes = {
    action: PropTypes.shape(CellActionShape).isRequired,
    isFirst: PropTypes.bool.isRequired
  };

  state = { isMenuOpen: false };

  onToggleMenu = () => {
    this.setState((prevState) => {
      return { isMenuOpen: !prevState.isMenuOpen };
    });
  };

  onHideMenu = () => {
    this.setState({isMenuOpen: false});
  };

  onGetMenuOptions = () => {
    return this.props.action.actions.map((action, index) => {
      return <span key={index} onClick={action.callback}>{action.text}</span>;
    });
  };

  isActionMenu = () => {
    return !this.props.action.callback && (this.props.action.actions && this.props.action.actions.length);
  };

  onActionButtonBlur = () => {
    if (this.isActionMenu()) {
      this.onHideMenu();
    }
  };

  onActionIconClick = (e) => {
    if (!this.isActionMenu()) {
      this.props.action.callback(e);
    } else if (this.props.action.actions && this.props.action.actions.length) {
      this.onToggleMenu();
    }
  };

  render() {
    const isActionMenu = this.isActionMenu();

    const cellActionClasses = classnames({
      [this.props.classes.action]: true,
      [this.props.classes.actionLast]: this.props.isFirst,
      'table-cell-action': true,
      'table-cell-action-last': this.props.isFirst
    });

    const actionButtonClasses = classnames({
      [this.props.classes.button]: true,
      'rdg-cell-action-button': true,
      'table-cell-action-button-toggled': this.state.isMenuOpen
    });
    // TODO make it a parameter
    const tooltip = '';

    return (
      <div className={cellActionClasses} onMouseLeave={this.onActionButtonBlur}>
          <IconButton
            aria-label={tooltip}
            aria-haspopup="true"
            className={actionButtonClasses}
            onClick={this.onActionIconClick}
          >{this.props.action.icon}</IconButton>
        {
          isActionMenu &&
          this.state.isMenuOpen &&
          <div className="table-cell-action-menu">
            {this.onGetMenuOptions()}
          </div>
        }
      </div>
    );
  }
}

export default withStyles(styles)(CellAction);
