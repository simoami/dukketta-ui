import { FC, useCallback, useEffect, useRef, useState } from 'react'
import FieldDialog from '@/components/FieldDialog'

interface FnParams {
  title: string
  value: string
  onConfirm: (value: string) => void
}
type OpenDialogFunction = (params: FnParams) => void

let openRenameDialogFn: OpenDialogFunction

interface RenameDialogProps {}
const RenameDialog: FC<RenameDialogProps> = (props) => {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('Rename')
  const [value, setValue] = useState('')
  const confirmFn = useRef<Function | null>(null)

  const handleConfirm = useCallback((value: string) => {
    setOpen(false)
    if (confirmFn?.current && typeof confirmFn.current === 'function') {
      confirmFn.current(value)
    }
  }, [])
  const handleClose = useCallback(() => {
    setOpen(false)
    confirmFn.current = null
  }, [])

  const openRenameDialog = useCallback<OpenDialogFunction>(({ title, value, onConfirm }) => {
    setOpen(true)
    setTitle(title)
    setValue(value)
    confirmFn.current = onConfirm
  }, [])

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

export const openRenameDialog: OpenDialogFunction = ({ title, value, onConfirm }) => {
  openRenameDialogFn({ title, value, onConfirm })
}

export default RenameDialog
