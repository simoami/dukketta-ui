import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { makeStyles } from '@material-ui/styles';
import { inject, Observer } from 'mobx-react';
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
import { compose } from 'recompose';

const useStyles = makeStyles(theme => ({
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
}));

const TemplateList = ({
  templates,
  maxHeight = 180,
  viewStore,
  projectTemplateStore,
  onSelect,
  deleteTemplate
}) => {
  const classes = useStyles();

  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [contextMenuTemplate, setContextMenuTemplate] = useState('');
  const [templateContextMenuEl, setTemplateContextMenuEl] = useState(null);

  useEffect(() => {
    projectTemplateStore.getAll();
  }, []);

  const onSelectTemplate = template => {
    setSelectedTemplate(template);
    onSelect && onSelect(template);
  };

  const onMenuClose = () => setTemplateContextMenuEl(null);
  const onShowTemplateMenu = template => event => {
    setContextMenuTemplate(template);
    setTemplateContextMenuEl(event.currentTarget);
    // viewStore.setSelected(template);
    // viewStore.toggleProjectTemplateContextMenu(event.currentTarget);
  };
  const confirmDeleteTemplate = async () => {
    await deleteTemplate(contextMenuTemplate);
    viewStore.toggleDeleteProjectTemplatePrompt();
    if (contextMenuTemplate === selectedTemplate) {
      onSelectTemplate(null);
    }
    setTemplateContextMenuEl(null);
  };

  return (
    <Observer>
      {() => (
        <div className={classes.scrollContainer} style={{ maxHeight }}>
          <List disablePadding>
            <ListItem
              className={classNames(classes.listItem, {
                [classes.selectedItem]: !selectedTemplate
              })}
              dense
              disableGutters
              button
              onClick={() => onSelectTemplate('')}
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
            {templates.map((template, index) => (
              <ListItem
                className={classNames(classes.listItem, {
                  [classes.selectedItem]: selectedTemplate === template
                })}
                dense
                disableGutters
                key={`template-row-${index}`}
                button
                onClick={() => onSelectTemplate(template)}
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
                    onClick={onShowTemplateMenu(template)}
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
            anchorEl={templateContextMenuEl}
            open={!!templateContextMenuEl}
            onClose={onMenuClose}
          >
            <MenuItem onClick={viewStore.toggleDeleteProjectTemplatePrompt}>
              <DeleteIcon className={classes.leftIcon} />
              Remove
            </MenuItem>
          </Menu>
          <ConfirmationDialog
            title={`Remove '${selectedTemplate && selectedTemplate.name}'?`}
            subheading={'Are you sure you want to remove this template?'}
            destructive={true}
            open={viewStore.isDeleteProjectTemplatePromptShown}
            onClose={viewStore.toggleDeleteProjectTemplatePrompt}
            onConfirm={confirmDeleteTemplate}
          />
        </div>
      )}
    </Observer>
  );
};

TemplateList.propTypes = {
  maxHeight: PropTypes.number,
  templates: PropTypes.arrayOf(PropTypes.object),
  projectTemplateStore: PropTypes.object,
  viewStore: PropTypes.object,
  onSelect: PropTypes.func,
  deleteTemplate: PropTypes.func
};

const mapStateToProps = stores => ({
  projectTemplateStore: stores.projectTemplateStore,
  deleteTemplate: stores.projectTemplateStore.destroy,
  viewStore: stores.viewStore,
  templates: stores.projectTemplateStore.items
});

export default compose(inject(mapStateToProps))(TemplateList);
