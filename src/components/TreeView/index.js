import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';

// Components
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import Collapse from '@material-ui/core/Collapse';
import ExpandLess from '@material-ui/icons/ExpandLess';
import ExpandMore from '@material-ui/icons/ExpandMore';

const styles = theme => ({
  list: {
    paddingTop: 0,
    paddingBottom: 0
  },
  nestedList: {
    paddingLeft: theme.spacing(2)
  },
  listItem: {
    paddingLeft: theme.spacing(1),
    paddingTop: theme.spacing(1 / 2),
    paddingBottom: theme.spacing(1 / 2),
    paddingRight: theme.spacing(1 / 2)
  },
  listItemText: {
    paddingLeft: 0,
    display: 'flex',
    alignItems: 'center'
  },
  icon: {
    minWidth: 0
  },
  selected: {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
    '&:hover': {
      backgroundColor: theme.palette.primary.light
    },
    '& svg': {
      color: theme.palette.common.white
    }
  },
  badge: {
    marginRight: theme.spacing(1),
    background: theme.standards.colors.gray[300],
    color: theme.palette.text.secondary,
    height: '1.4em',
    borderRadius: 20,
    paddingLeft: theme.spacing(1),
    paddingRight: theme.spacing(1),
    fontSize: '90%',
    display: 'flex',
    alignItems: 'center'
  }
});

class TreeView extends React.PureComponent {
  state = {
    expanded: {}
  };

  handleClick = node => {
    if (this.isLeaf(node)) {
      this.props.onSelect(node);
      // this.setState({ selected: node });
      return;
    }

    const expanded = Object.assign({}, this.state.expanded);
    if (expanded[node.model.id]) {
      delete expanded[node.model.id];
    } else {
      expanded[node.model.id] = node;
    }
    this.setState({ expanded: expanded });
  };

  isExpanded = id => {
    return !!this.state.expanded[id];
  };

  isSelected = node => {
    return this.props.selected && this.props.selected.id === node.model.id;
  };

  isLeaf = node => {
    return typeof node.model.type !== 'undefined';
  };

  recursiveList = (node, index) => {
    const { classes, getIcon, getTitle } = this.props;
    const isLeaf = this.isLeaf(node);

    let children;

    if (!isLeaf) {
      children = node.children.map((node, i) => this.recursiveList(node, i));
    }

    const nodeId = `node-${node.model.id}-${index}`;
    const expanded = this.isExpanded(node.model.id);
    const nodeIcon =
      typeof getIcon === 'function' ? getIcon(node, isLeaf, expanded) : null;
    const nodeTitle =
      typeof getTitle === 'function'
        ? getTitle(node, isLeaf, expanded)
        : node.model.title;
    return (
      <div key={nodeId}>
        <ListItem
          button
          dense
          disableGutters
          className={
            this.isSelected(node)
              ? `${classes.listItem} ${classes.selected}`
              : classes.listItem
          }
          onClick={() => this.handleClick(node)}
        >
          {nodeIcon && (
            <ListItemIcon className={classes.icon}>{nodeIcon}</ListItemIcon>
          )}
          <ListItemText
            disableTypography
            primary={nodeTitle}
            className={classes.listItemText}
          />
          {!isLeaf && (
            <div className={classes.badge}>{String(node.children.length)}</div>
          )}
          {!isLeaf && (expanded ? <ExpandLess /> : <ExpandMore />)}
        </ListItem>
        {!isLeaf && children && (
          <Collapse in={expanded} timeout="auto" unmountOnExit>
            <List className={`${classes.list} ${classes.nestedList}`}>
              {children}
            </List>
          </Collapse>
        )}
      </div>
    );
  };

  render() {
    const { classes, tree } = this.props;

    return (
      <List className={classes.list}>
        {tree.map((node, i) => this.recursiveList(node, i))}
      </List>
    );
  }
}

TreeView.propTypes = {
  classes: PropTypes.object.isRequired,
  tree: PropTypes.array,
  selected: PropTypes.object,
  onSelect: PropTypes.func.isRequired,
  getIcon: PropTypes.func,
  getTitle: PropTypes.func
};

export default withStyles(styles)(TreeView);
