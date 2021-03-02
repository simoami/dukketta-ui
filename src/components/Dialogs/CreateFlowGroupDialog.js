import React, { useCallback, useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { compose } from 'recompose'
import FieldDialog from 'components/FieldDialog'

let openFn

const CreateFlowGroupDialog = ({
  viewStore,
  createGroup,
  entityId,
  ...props
}) => {
  const [open, setOpen] = useState(false)
  const confirmFn = useRef(null)
  const entityIdRef = useRef(null)

  const handleConfirmFn = useCallback(
    async (name) => {
      setOpen(false)
      await createGroup({
        name,
        entityId: entityIdRef.current,
      })
      typeof confirmFn.current === 'function' && confirmFn.current(name)
    },
    [createGroup]
  )

  const handleClose = useCallback(() => {
    setOpen(false)
    confirmFn.current = null
  }, [])

  const openDialog = useCallback(({ entityId, onConfirm }) => {
    setOpen(true)
    entityIdRef.current = entityId
    confirmFn.current = onConfirm
  }, [])

  useEffect(() => {
    openFn = openDialog
  }, [openDialog])

  return (
    <Observer>
      {() => (
        <FieldDialog
          title="Create New Group"
          subheading="Please enter a name for the group"
          confirmLabel="Create"
          fullWidth
          maxWidth="xs"
          onConfirm={handleConfirmFn}
          onClose={handleClose}
          open={open}
          {...props}
        />
      )}
    </Observer>
  )
}

CreateFlowGroupDialog.propTypes = {
  viewStore: PropTypes.object.isRequired,
  createGroup: PropTypes.func.isRequired,
}

export function open({ entityId, onConfirm }) {
  openFn({ entityId, onConfirm })
}

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  createGroup: stores.groupStore.create,
})

export default compose(
  inject(mapStateToProps)
)(CreateFlowGroupDialog)
