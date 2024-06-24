import React, { useCallback, useEffect, useRef, useState } from 'react'
import FieldDialog from '@/components/FieldDialog'
import { useDuplicateFlow } from '@/core/api/flows'

let openFn

const DuplicateFlowDialog = ({ viewStore, ...props }) => {
  const [open, setOpen] = useState(false)
  const confirmFn = useRef(null)
  const flowRef = useRef(null)
  const projectIdRef = useRef(null)
  const { mutate: duplicateFlow } = useDuplicateFlow()

  const handleConfirmFn = useCallback(
    (name) => {
      setOpen(false)
      duplicateFlow({ flowId: flowRef.current.id, projectId: projectIdRef.current, name })
      typeof confirmFn.current === 'function' && confirmFn.current(name)
    },
    [flowRef, projectIdRef, duplicateFlow],
  )

  const handleClose = useCallback(() => {
    setOpen(false)
    confirmFn.current = null
  }, [])

  const openDialog = useCallback(({ flow, projectId, onConfirm }) => {
    setOpen(true)
    flowRef.current = flow
    projectIdRef.current = projectId
    confirmFn.current = onConfirm
  }, [])

  useEffect(() => {
    openFn = openDialog
  }, [openDialog])

  return (
    <FieldDialog
      title="Duplicate Flow"
      confirmLabel="Duplicate"
      fullWidth
      maxWidth="xs"
      fieldValue={`${flowRef.current?.name} copy`}
      onConfirm={handleConfirmFn}
      onClose={handleClose}
      open={open}
      {...props}
    />
  )
}

export function open({ flow, projectId, onConfirm }) {
  openFn({ flow, projectId, onConfirm })
}

export default DuplicateFlowDialog
