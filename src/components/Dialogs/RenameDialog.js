import React, { useCallback, useEffect, useRef, useState } from 'react'
import FieldDialog from 'components/FieldDialog'

let openRenameDialogFn

const RenameDialog = (props) => {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('Rename')
  const [value, setValue] = useState('')
  const confirmFn = useRef(null)

  const handleConfirm = useCallback(value => {
    setOpen(false)
    typeof confirmFn.current === 'function' && confirmFn.current(value)
  }, [])
  const handleClose = useCallback(() => {
    setOpen(false)
    confirmFn.current = null
  }, [])

  const openRenameDialog = useCallback(
    ({ title, value, onConfirm }) => {
      setOpen(true)
      setTitle(title)
      setValue(value)
      confirmFn.current = onConfirm
    },
    [],
  )

  useEffect(() => {
    openRenameDialogFn = openRenameDialog
  }, [openRenameDialog])

  return (
    <FieldDialog
      title={title}
      confirmLabel="Rename"
      fullWidth
      maxWidth="xs"
      fieldValue={value}
      open={!!open}
      onClose={handleClose}
      onConfirm={handleConfirm}
      {...props}
    />
  )
}

RenameDialog.propTypes = {}

export function openRenameDialog({
  title,
  value,
  onConfirm,
}) {
  openRenameDialogFn({ title, value, onConfirm })
}

export default RenameDialog
