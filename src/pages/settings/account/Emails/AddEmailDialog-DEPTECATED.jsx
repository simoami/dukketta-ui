import React, { useCallback, useEffect, useRef, useState } from 'react'
import FieldDialog from '@/components/FieldDialog'
import { Trans } from 'react-i18next'

let openDialogFn

const AddEmailDialog = (props) => {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('')
  const confirmFn = useRef(null)

  const handleConfirm = useCallback((value) => {
    setOpen(false)
    typeof confirmFn.current === 'function' && confirmFn.current(value)
  }, [])
  const handleClose = useCallback(() => {
    setOpen(false)
    confirmFn.current = null
  }, [])

  const openDialog = useCallback(({ value, onConfirm }) => {
    setOpen(true)
    setValue(value)
    confirmFn.current = onConfirm
  }, [])

  useEffect(() => {
    openDialogFn = openDialog
  }, [openDialog])

  return (
    <FieldDialog
      title={<Trans>Add new email</Trans>}
      subheading={
        <Trans>Enter the email address below. You will be sent an email to confirm it</Trans>
      }
      confirmLabel={<Trans i18nKey="common.actions.add" />}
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

AddEmailDialog.propTypes = {}

export function openDialog({ value, onConfirm }) {
  openDialogFn({ value, onConfirm })
}

export default AddEmailDialog
