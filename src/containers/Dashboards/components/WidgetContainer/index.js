import React from 'react';
import PropTypes from 'prop-types';

import {makeStyles} from '@material-ui/styles';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import CardHeader from '@material-ui/core/CardHeader';
import Menu from '@material-ui/core/Menu';
import MenuItem from '@material-ui/core/MenuItem';
import IconButton from '@material-ui/core/IconButton';
import MoreVertIcon from '@material-ui/icons/MoreVert';
import Typography from '@material-ui/core/Typography';
import Tooltip from '@material-ui/core/Tooltip';
import { withStyles } from '@material-ui/core/styles';

import HelpIcon from 'components/HelpIcon';
import TestWidget from '../Widgets/TestWidget';


const widgetComponents = {
  TestWidget
};

const useStyles = makeStyles(() => ({
  headerRoot: {
    paddingBottom: '0px'
  },
  helpIcon: {
    width: 18,
    height: 18
  }
}));

const WidgetContainer = ({
  title,
  subtitle,
  description,
  component
}) => {
  const classes = useStyles();
  const [actionMenuAnchorEl, setActionMenuAnchorEl] = React.useState(null);
  const openActionMenu = event => setActionMenuAnchorEl(event.currentTarget);
  const onActionMenuClose = () => setActionMenuAnchorEl(null);

  const WidgetComponent = widgetComponents[component];

  const actionButtons = (
    <Tooltip title="More" placement="bottom" enterDelay={500}>
      <IconButton onClick={openActionMenu}>
        <MoreVertIcon />
      </IconButton>
    </Tooltip>
  );

  const actionMenu = (
    <Menu
      getContentAnchorEl={null}
      anchorEl={actionMenuAnchorEl}
      anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      transformOrigin={{ horizontal: 'right', vertical: 'top' }}
      open={Boolean(actionMenuAnchorEl)}
      onClose={onActionMenuClose}
      disableAutoFocusItem
    >
      <MenuItem onClick={onActionMenuClose}>Download as CSV</MenuItem>
    </Menu>
  );

  return (
    <Card elevation={0}>
      <CardHeader
        classes={{ root: classes.headerRoot }}
        title={
          <>
            {title}
            {description &&
            <HelpIcon placement="bottom" text={description} className={classes.helpIcon}/>
            }
          </>
        }
        titleTypographyProps={{ variant: 'h6' }}
        subheader={subtitle}
        subheaderTypographyProps={{ variant: 'body2' }}
        action={actionButtons}
      />
      <CardContent>
        {actionMenu}
        <Typography component="div">
          <WidgetComponent />
        </Typography>
      </CardContent>
    </Card>
  );
};

WidgetContainer.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string,
  description: PropTypes.string,
  component: PropTypes.string.isRequired
};

export default WidgetContainer;
