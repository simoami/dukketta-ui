import React from 'react'
import PropTypes from 'prop-types'
import { makeStyles, withStyles, InputBase, fade } from '@material-ui/core'
import SearchIcon from '@material-ui/icons/Search'
import { BsGridFill as GridIcon } from 'react-icons/bs'
import { FaListUl as ListIcon } from 'react-icons/fa'
// import { MdFilterList as FilterIcon } from 'react-icons/md'
import { ToggleButtonGroup, ToggleButton } from '@material-ui/lab'

const SearchField = withStyles(theme => ({
  root: {
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.divider,
    '&:hover,&:focus': {
      backgroundColor: fade(theme.palette.divider, 0.15),
    },
    width: '100%',
    [theme.breakpoints.up('sm')]: {
      width: 'auto',
    },
  },
  searchIcon: {
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputRoot: {
    color: 'inherit',
  },
  inputInput: {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)}px)`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('sm')]: {
      width: '12ch',
      '&:focus': {
        width: '20ch',
      },
    },
  },
}))(function SearchField({ classes, value, onChange, ...props }) {
  return (
    <div className={classes.root} {...props}>
      <div className={classes.searchIcon}>
        <SearchIcon />
      </div>
      <InputBase
        placeholder="Search…"
        classes={{
          root: classes.inputRoot,
          input: classes.inputInput,
        }}
        inputProps={{ 'aria-label': 'search' }}
        value={value}
        onChange={onChange}
      />
    </div>
  )
})

const StyledToggleButtonGroup = withStyles((theme) => ({
  root: {
    borderRadius: theme.shape.borderRadius,
    backgroundColor: fade(theme.palette.divider, 0.2),
  },
  grouped: {
    margin: 1, // theme.spacing(0.25),
    padding: theme.spacing(0, 1.25),
    border: 'none',
    borderRadius: theme.shape.borderRadius / 2,
  },
}))(ToggleButtonGroup)

const StyledToggleButton = withStyles((theme) => ({
  root: {
    height: 30,
    opacity: 0.9,
    '&:hover,&:focus': {
      backgroundColor: fade(theme.palette.common.white, 0.7),
    },
    '&$selected': {
      backgroundColor: theme.palette.common.white,
      color: theme.palette.action.active,
      opacity: 1,
      '&:hover,&:focus': {
        backgroundColor: fade(theme.palette.common.white, 0.7),
      },
    },
  },
  selected: {},
}))(ToggleButton)

const ViewMode = ({ classes, value = 'list', onChange, ...props }) => {
  return (
    <StyledToggleButtonGroup aria-label="view mode" exclusive value={value} onChange={onChange} {...props}>
      <StyledToggleButton disableTouchRipple value="list" aria-label="list view">
        <ListIcon />
      </StyledToggleButton>
      <StyledToggleButton disableTouchRipple value="grid" aria-label="grid view">
        <GridIcon />
      </StyledToggleButton>
    </StyledToggleButtonGroup>
  )
}

// const FilterButton = withStyles(theme => ({
//   root: {
//     minWidth: 32,
//     height: 32,
//     padding: theme.spacing(0, 1),
//     // borderWidth: 2,
//     borderColor: fade(theme.palette.divider, 0.2),
//     borderRadius: theme.shape.borderRadius,
//     backgroundColor: theme.palette.common.white,
//     color: theme.palette.action.active,
//   },
// }))(function FilterButton({ classes, value, onChange, ...props }) {
//   return (
//     <Button variant="outlined" size="small" className={classes.root} {...props}>
//       <FilterIcon size={18} />
//     </Button>
//   )
// })

const useStyles = makeStyles(theme => ({
  root: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing(2),
  },
  filters: {
    display: 'flex',
    alignItems: 'center',
    '& > *': {
      marginLeft: theme.spacing(1),
    },
  },
}))

const ProjectToolbar = ({ viewMode, onViewModeChange, searchValue, onSearchChange }) => {
  const classes = useStyles()
  return (
    <div className={classes.root}>
      <SearchField value={searchValue} onChange={onSearchChange} />
      <div className={classes.filters}>
        {/* <FilterButton /> */}
        <ViewMode value={viewMode} onChange={onViewModeChange} />
      </div>
    </div>
  )
}

ProjectToolbar.propTypes = {
  viewMode: PropTypes.string,
  searchValue: PropTypes.string,
  onViewModeChange: PropTypes.func,
  onSearchChange: PropTypes.func,
}

export default ProjectToolbar
