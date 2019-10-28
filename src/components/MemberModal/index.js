import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { compose } from 'recompose'
import { FormattedMessage } from 'react-intl'
import { makeStyles } from '@material-ui/styles'
// Components
import useMediaQuery from '@material-ui/core/useMediaQuery'
import Dialog from '@material-ui/core/Dialog'
import DialogContent from '@material-ui/core/DialogContent'
import DialogActions from '@material-ui/core/DialogActions'
import DialogTitle from '@material-ui/core/DialogTitle'
import Button from '@material-ui/core/Button'
import IconButton from '@material-ui/core/IconButton'
import CloseIcon from '@material-ui/icons/Close'
import Grid from '@material-ui/core/Grid'
import TextField from '@material-ui/core/TextField'
import CircularProgress from '@material-ui/core/CircularProgress'
import Checkbox from '@material-ui/core/Checkbox'
import FormControlLabel from '@material-ui/core/FormControlLabel'
import Typography from '@material-ui/core/Typography'
import MemberSelector from 'components/MemberSelector'
import EmptyState from 'components/EmptyState'
import AllDoneImage from 'components/SvgIcons/EmptyStates/AllDone'
import { green } from '@material-ui/core/colors'

const useStyles = makeStyles(theme => ({
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12,
  },
  radioRow: {
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(1 / 2),
  },
  sectionTitle: {
    marginTop: theme.spacing(2),
  },
  content: {
    padding: theme.spacing(2, 0, 0, 0),
  },
  closeButton: {
    position: 'absolute',
    right: theme.spacing(2),
    color: theme.palette.grey[500],
  },
}))

const MemberModal = ({
  open,
  members,
  project,
  viewStore,
  getProjectById,
  listMembers,
  addMembers,
  ...props
}) => {
  const classes = useStyles()
  const fullscreen = useMediaQuery(theme => theme.breakpoints.down('xs'))
  const [selected, setSelected] = useState([])
  const [dirty, setDirty] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const count = selected.length
  const productMembers = project ? project.members.map(m => m.membershipId) : []
  const selectableMembers = (members || []).filter(m => !productMembers.includes(m.id))

  const loadData = () =>
    listMembers({
      // sortBy: 'name',
      // sortDirection,
    })

  useEffect(() => {
    if (open) {
      loadData()
      setSelected([])
      // setSelected(project ? project.members.map(m => m.membershipId) : [])
      setDirty(false)
      setIsSubmitting(false)
    }
  }, [project, open])

  const handleClose = viewStore.toggleEditProjectMembersDialog

  const onSelect = (e, id) => {
    const data = [...selected]
    const idx = data.indexOf(id)
    idx > -1 ? data.splice(idx, 1) : data.push(id)
    setSelected(data)
    setDirty(data.length > 0)
  }

  // const onSubmit = (values) => {
  //   (values.id ? updateMember : createMember)(values)
  //     // .then(() => findEntities(values.projectId))
  //     .finally(() => {
  //       viewStore.toggleCreateMemberDialog()
  //     })
  // }

  const handleClick = async () => {
    setIsSubmitting(true)
    try {
      await addMembers(project, selected)
      await getProjectById(project.id)
    } finally {
      setIsSubmitting(false)
      handleClose()
    }
  }

  const emptyStateProps = {
    size: 'narrow',
    description: 'All existing members are collaborating on this project',
    image: <AllDoneImage />,
    imageWidth: 120,
    imageHeight: 60,
    primaryAction: (
      <Button fullWidth variant="outlined" color="primary" onClick={handleClose}>
        Got it!
      </Button>
    ),
  }

  return (
    <Observer>
      {() => (
        <Dialog
          open={open}
          modal="true"
          fullScreen={fullscreen}
          aria-labelledby="add-edit-member-dialog"
          onClose={handleClose}
          {...props}
        >
          <DialogTitle>
            Add collaborators to the project
            <IconButton aria-label="close" className={classes.closeButton} onClick={handleClose}>
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent className={classes.content}>
            {selectableMembers.length > 0
              ? <MemberSelector members={selectableMembers} selected={selected} onSelect={onSelect} />
              : <EmptyState {...emptyStateProps} />}
          </DialogContent>
          {selectableMembers.length > 0 && (
            <DialogActions>
              <Button
                variant="contained"
                color="primary"
                type="submit"
                fullWidth
                size="large"
                disabled={!dirty || isSubmitting}
                onClick={handleClick}
              >
                {isSubmitting ? (
                  <CircularProgress
                    color="inherit"
                    size={24}
                    className={classes.buttonProgress}
                  />
                ) : <FormattedMessage id={count > 0 ? 'project.members.addSelected' : 'common.actions.add'} values={{ count }} />}
              </Button>
            </DialogActions>
          )}
        </Dialog>
      )}
    </Observer>
  )
}

MemberModal.propTypes = {
  members: PropTypes.arrayOf(PropTypes.object),
  project: PropTypes.object,
  getProjectById: PropTypes.func.isRequired,
  listMembers: PropTypes.func.isRequired,
  addMembers: PropTypes.func.isRequired,
  viewStore: PropTypes.object.isRequired,
}

const mapStateToProps = stores => ({
  members: stores.memberStore.items,
  getProjectById: stores.projectStore.getById,
  listMembers: stores.memberStore.list,
  addMembers: stores.projectStore.addMembers,
  viewStore: stores.viewStore,
})

export default compose(inject(mapStateToProps))(MemberModal)
