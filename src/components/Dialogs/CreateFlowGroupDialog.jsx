import React, { useCallback, useEffect, useRef, useState } from 'react'
import FieldDialog from '@/components/FieldDialog'
import { useCreateGroup } from '@/core/api/groups'

let openFn

const CreateFlowGroupDialog = (props) => {
  const [open, setOpen] = useState(false)
  const confirmFn = useRef(null)
  const projectIdRef = useRef(null)
  const entityIdRef = useRef(null)
  const { mutate: createGroup } = useCreateGroup()

  const handleConfirmFn = useCallback(
    async (name) => {
      setOpen(false)
      await createGroup({
        group: {
          name,
          entityId: entityIdRef.current,
        },
        projectId: projectIdRef.current,
      })
      typeof confirmFn.current === 'function' && confirmFn.current(name)
    },
    [createGroup],
  )

  const handleClose = useCallback(() => {
    setOpen(false)
    confirmFn.current = null
  }, [])

  const openDialog = useCallback(({ entityId, projectId, onConfirm }) => {
    setOpen(true)
    entityIdRef.current = entityId
    projectIdRef.current = projectId
    confirmFn.current = onConfirm
  }, [])

  useEffect(() => {
    openFn = openDialog
  }, [openDialog])

  return (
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
  )
}

export function open({ entityId, projectId, onConfirm }) {
  openFn({ entityId, projectId, onConfirm })
}

export default CreateFlowGroupDialog
