import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import { inject, observer } from 'mobx-react';
import classNames from 'classnames';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemAvatar from '@material-ui/core/ListItemAvatar';
import ListItemText from '@material-ui/core/ListItemText';
import Avatar from '@material-ui/core/Avatar';
import ListItemSecondaryAction from '@material-ui/core/ListItemSecondaryAction';
import IconButton from '@material-ui/core/IconButton';
import Menu from '@material-ui/core/Menu';
import Fade from '@material-ui/core/Fade';
import MenuItem from '@material-ui/core/MenuItem';
import MoreVertIcon from '@material-ui/icons/MoreVert';
import DeleteIcon from '@material-ui/icons/Delete';
import TilesIcon from 'components/SvgIcons/Tiles';
import DashedBorderIcon from 'components/SvgIcons/DashedBorder';
import ConfirmationDialog from 'components/ConfirmationDialog';

const styles = theme => ({
  avatar: {
    backgroundColor: theme.standards.colors.gray[100],
    width: 40,
    height: 40
  },
  listItem: {
    paddingLeft: 8,
    border: '2px solid transparent'
  },
  scrollContainer: {
    overflow: 'auto'
  },
  selectedItem: {
    borderColor: theme.palette.primary.main
  },
  leftIcon: {
    marginRight: theme.spacing(2)
  }
});

const mapStateToProps = stores => ({
  projectTemplateStore: stores.projectTemplateStore,
  viewStore: stores.viewStore,
  templates: stores.projectTemplateStore.items,
  creating: stores.projectStore.creating,
  updating: stores.projectStore.updating,
  error: stores.projectStore.error
});

@inject(mapStateToProps)
@observer
class TemplateList extends React.Component {
  state = {
    selectedTemplate: ''
  };

  componentDidMount() {
    this.loadData(this.props.flowId);
  }

  componentDidUpdate(prevProps) {
    if (this.props.flowId !== prevProps.flowId) {
      this.loadData(this.props.flowId);
    }
  }

  loadData = () => {
    this.props.projectTemplateStore.getAll();
  };

  onSelectTemplate(template) {
    this.setState({ selectedTemplate: template });
    if (this.props.onSelect) {
      this.props.onSelect(template);
    }
  }

  onShowTemplateMenu = template => event => {
    this.props.viewStore.setSelected(template);
    this.props.viewStore.toggleProjectTemplateContextMenu(event.currentTarget);
  };

  render() {
    const {
      classes,
      templates,
      maxHeight,
      viewStore,
      projectTemplateStore
    } = this.props;
    const { selectedTemplate } = this.state;

    return (
      <div className={classes.scrollContainer} style={{ maxHeight }}>
        <List disablePadding>
          <ListItem
            className={classNames(classes.listItem, {
              [classes.selectedItem]: !selectedTemplate
            })}
            dense
            disableGutters
            button
            onClick={() => this.onSelectTemplate('')}
          >
            <ListItemAvatar>
              <Avatar aria-label="Entity" className={classes.avatar}>
                <DashedBorderIcon color="primary" />
              </Avatar>
            </ListItemAvatar>
            <ListItemText
              primary={'Blank Project'}
              secondary={'Start with an empty project'}
            />
          </ListItem>
          {templates.map(template => (
            <ListItem
              className={classNames(classes.listItem, {
                [classes.selectedItem]: selectedTemplate === template
              })}
              dense
              disableGutters
              key={template.id}
              button
              onClick={() => this.onSelectTemplate(template)}
            >
              <ListItemAvatar>
                <Avatar aria-label="Entity" className={classes.avatar}>
                  <TilesIcon color="primary" />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={template.name}
                secondary={template.description}
              />
              <ListItemSecondaryAction className={classes.optionsAction}>
                <IconButton
                  aria-label="Options"
                  aria-owns={open ? 'menu-template-item' : null}
                  aria-haspopup="true"
                  onClick={e => this.onShowTemplateMenu(template)(e)}
                >
                  <MoreVertIcon viewBox="-2 -2 28 28" />
                </IconButton>
              </ListItemSecondaryAction>
            </ListItem>
          ))}
        </List>
        <Menu
          MenuListProps={{ disablePadding: true, dense: true }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          getContentAnchorEl={null}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          TransitionComponent={Fade}
          anchorEl={viewStore.projectTemplateContextMenuShownEl}
          open={viewStore.isProjectTemplateContextMenuShown}
          onClose={viewStore.toggleProjectTemplateContextMenu}
        >
          <MenuItem
            onClick={() =>
              this.props.viewStore.toggleDeleteProjectTemplatePrompt()
            }
          >
            <DeleteIcon className={classes.leftIcon} />
            Remove
          </MenuItem>
        </Menu>
        <ConfirmationDialog
          title={`Remove '${this.props.viewStore.selectedName}'?`}
          subheading={'Are you sure you want to remove this template?'}
          destructive={true}
          open={this.props.viewStore.isDeleteProjectTemplatePromptShown}
          onClose={() =>
            this.props.viewStore.toggleDeleteProjectTemplatePrompt()
          }
          onConfirm={() => projectTemplateStore.destroy(viewStore.selected)}
        />
      </div>
    );
  }
}

TemplateList.propTypes = {
  classes: PropTypes.object.isRequired,
  onSelect: PropTypes.func,
  maxHeight: PropTypes.number
};

TemplateList.defaultProps = {
  maxHeight: 180
};

export default withStyles(styles)(TemplateList);
