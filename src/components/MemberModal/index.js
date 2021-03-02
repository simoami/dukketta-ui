import React, { useState, useEffect, useCallback } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { compose } from 'recompose'
import { makeStyles } from '@material-ui/core/styles'
// Components
import useMediaQuery from '@material-ui/core/useMediaQuery'
import Dialog from '@material-ui/core/Dialog'
import DialogContent from '@material-ui/core/DialogContent'
import DialogActions from '@material-ui/core/DialogActions'
import DialogTitle from '@material-ui/core/DialogTitle'
import IconButton from '@material-ui/core/IconButton'
import CloseIcon from '@material-ui/icons/Close'
import Button from 'components/Button'
import MemberSelector from 'components/MemberSelector'
import EmptyState from 'components/EmptyState'
import AllDoneImage from 'components/SvgIcons/EmptyStates/AllDone'
import { Trans } from 'react-i18next'

const useStyles = makeStyles(theme => ({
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
  const productMembers = project ? project.projectMemberships.map(m => m.membershipId) : []
  const selectableMembers = (members || []).filter(m => !productMembers.includes(m.id))

  const loadData = useCallback(() =>
    listMembers({
      // sortBy: 'name',
      // sortDirection,
    }), [listMembers])

  useEffect(() => {
    if (open) {
      loadData()
      setSelected([])
      // setSelected(project ? project.projectMemberships.map(m => m.id) : [])
      setDirty(false)
      setIsSubmitting(false)
    }
  }, [project, open, loadData])

  const handleClose = viewStore.toggleEditProjectMembersDialog

  const onSelect = useCallback((e, id) => {
    const data = [...selected]
    const idx = data.indexOf(id)
    idx > -1 ? data.splice(idx, 1) : data.push(id)
    setSelected(data)
    setDirty(data.length > 0)
  }, [selected])

  // const handleSubmit = (values) => {
  //   (values.id ? updateMember : createMember)(values)
  //     // .then(() => findEntities(values.projectId))
  //     .finally(() => {
  //       viewStore.toggleCreateMemberDialog()
  //     })
  // }

  const handleClick = useCallback(async () => {
    setIsSubmitting(true)
    try {
      await addMembers(project, selected)
      await getProjectById(project.id)
    } finally {
      setIsSubmitting(false)
      handleClose()
    }
  }, [addMembers, getProjectById, handleClose, project, selected])

  const emptyStateProps = {
    size: 'narrow',
    description: 'All existing members are collaborating on this project',
    animate: true,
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
                busy={isSubmitting}
                disabled={!dirty}
                onClick={handleClick}
              >
                <Trans i18nKey={count > 0 ? 'project.members.addSelected' : 'common.actions.add'} values={{ count }} />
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
