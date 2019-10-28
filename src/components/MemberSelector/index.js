import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { compose } from 'recompose'
import { inject } from 'mobx-react'
import { makeStyles } from '@material-ui/styles'
import Typography from '@material-ui/core/Typography'
import MuiAvatar from '@material-ui/core/Avatar'
import List from '@material-ui/core/List'
import ListItem from '@material-ui/core/ListItem'
import ListItemAvatar from '@material-ui/core/ListItemAvatar'
import ListItemText from '@material-ui/core/ListItemText'
import ListItemSecondaryAction from '@material-ui/core/ListItemSecondaryAction'
import AddIcon from '@material-ui/icons/Add'
import CheckIcon from '@material-ui/icons/Check'
import Avatar from 'components/Avatar'
import { green } from '@material-ui/core/colors'

// import AvatarItemCell from 'components/Table/cells/AvatarItemCell'
// import { List, AutoSizer } from 'react-virtualized'

const useStyles = makeStyles(theme => ({
  container: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
  stats: {
    padding: theme.spacing(0, 2, 1, 2),
  },
  secondaryActions: {
    pointerEvents: 'none',
    paddingRight: theme.spacing(2),
  },
  addButton: {
    padding: theme.spacing(0.5),
  },
  icon: {
    width: 24,
    height: 24,
  },
  checked: {
    background: theme.palette.secondary.main, // green[600],
  },
  unchecked: {
    // background: theme.standards.colors.gray[400], // green[600],
  },
}))

const MemberSelector = ({
  className,
  members,
  isLoading,
  selected,
  onSelect,
  disabled,
  sortable,
}) => {
  const classes = useStyles()
  const rowCount = members.length

  const getAvatar = rowData => {
    return (
      <Avatar
        aria-label="Avatar"
        color="light"
        name={rowData.fullName}
      />
    )
  }
  const isSelected = member => selected.includes(member.id)
  const onSelectFn = id => e => onSelect(e, id)
  const rowRenderer = (member, index) => {
    return (
      <ListItem button key={index} onClick={onSelectFn(member.id)}>
        <ListItemAvatar classes={{ root: classes.listItemIconWrapper }}>
          {getAvatar(member)}
        </ListItemAvatar>
        <ListItemText primary={member.fullName} secondary={member.role.name} />
        <ListItemSecondaryAction className={classes.secondaryActions}>
          {/* <IconButton className={classes.addButton} onClick={onSelectFn(member.id)}> */}
          {isSelected(member)
            ? <MuiAvatar className={classes.checked}><CheckIcon className={classes.icon} /></MuiAvatar>
            : <MuiAvatar className={classes.unchecked}><AddIcon className={classes.icon} /></MuiAvatar>}
          {/* </IconButton> */}
        </ListItemSecondaryAction>
      </ListItem>
    )
  }

  return (
    <div className={cn(classes.container, className)}>
      <Typography variant="body2" className={classes.stats}>
        {isLoading && rowCount === 0
          ? 'Loading...'
          : `Showing ${rowCount} user(s)`}
      </Typography>
      <List disablePadding>
        {
          members.map((member, index) => rowRenderer(member, index))
        }
      </List>
    </div>
  )
}

MemberSelector.propTypes = {
  members: PropTypes.arrayOf(PropTypes.object),
  /** List of member ids to mark as checked */
  selected: PropTypes.array,
  /** On select/deselect callback handler */
  onSelect: PropTypes.func,
  /** List of member ids to mark as disabled */
  disabled: PropTypes.array,
  sortable: PropTypes.bool,
}

MemberSelector.defaultProps = {
  selected: [],
  disabled: [],
  sortable: false,
}

const mapStateToProps = stores => ({
  isLoading: stores.memberStore.busy,
})

export default compose(
  inject(mapStateToProps),
)(MemberSelector)
