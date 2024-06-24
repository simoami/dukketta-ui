import { FC, ReactElement, ReactNode, useCallback } from 'react'
import PropTypes from 'prop-types'
import useMediaQuery from '@material-ui/core/useMediaQuery'
import {
  Field,
  FieldProps,
  Form,
  Formik,
  FormikConfig,
  FormikHandlers,
  FormikProps,
  FormikValues,
} from 'formik'
import { fieldToTextField } from '@/core/helpers/form'
import TextField from '@material-ui/core/TextField'
import Button from '@material-ui/core/Button'
import Dialog, { DialogProps } from '@material-ui/core/Dialog'
import DialogContent from '@material-ui/core/DialogContent'
import DialogContentText from '@material-ui/core/DialogContentText'
import DialogActions from '@material-ui/core/DialogActions'
import DialogTitle from '@material-ui/core/DialogTitle'
import { Trans } from 'react-i18next'
import { Theme } from '@material-ui/core'

interface FieldDialogProps extends Omit<DialogProps, 'title'> {
  open: boolean
  title: ReactNode
  subheading?: ReactNode
  fieldTitle?: string
  fieldType?: string
  fieldValue: string
  confirmLabel: ReactNode
  onConfirm: (value: string) => void
  onClose: (event: any) => void
}

const FieldDialog: FC<FieldDialogProps> = ({
  open,
  title,
  subheading,
  fieldTitle,
  fieldType,
  fieldValue,
  confirmLabel,
  onConfirm,
  onClose,
  ...props
}) => {
  const initialValues = { value: fieldValue }
  const fullscreen = useMediaQuery<Theme>((theme) => theme.breakpoints.down('xs'))
  const handleSubmit = useCallback<FormikConfig<typeof initialValues>['onSubmit']>(
    (values, { setSubmitting }) => {
      onConfirm && onConfirm(values.value)
      setSubmitting(false)
    },
    [onConfirm],
  )
  const validate = useCallback((values: FormikValues) => {
    const errors: { value?: string } = {}
    if (!values.value) {
      errors.value = 'Required'
    }
    return errors
  }, [])

  return (
    <Dialog
      open={!!open}
      onClose={onClose}
      disableAutoFocus
      fullScreen={fullscreen}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      {...props}
    >
      <Formik initialValues={initialValues} validate={validate} onSubmit={handleSubmit}>
        {({ isValid, dirty, isSubmitting }) => (
          <Form>
            <DialogTitle>{title}</DialogTitle>
            <DialogContent>
              {subheading && <DialogContentText variant="body1">{subheading}</DialogContentText>}
              <Field name="value">
                {(props: FieldProps) => (
                  <TextField
                    fullWidth
                    margin="dense"
                    label={fieldTitle}
                    type={fieldType}
                    inputRef={(e) => e && !dirty && e.select()}
                    autoFocus
                    {...fieldToTextField(props)}
                  />
                )}
              </Field>
            </DialogContent>

            <DialogActions>
              <Button onClick={onClose} color="primary">
                <Trans i18nKey="common.actions.cancel" />
              </Button>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={!isValid || isSubmitting}
              >
                {confirmLabel}
              </Button>
            </DialogActions>
          </Form>
        )}
      </Formik>
    </Dialog>
  )
}

FieldDialog.propTypes = {
  // open: PropTypes.bool,
  // title: PropTypes.node,
  // subheading: PropTypes.node,
  // fieldTitle: PropTypes.node,
  // fieldType: PropTypes.string,
  // fieldValue: PropTypes.string,
  // confirmLabel: PropTypes.node,
  // onClose: PropTypes.func,
  // onConfirm: PropTypes.func,
}

FieldDialog.defaultProps = {
  open: false,
  fieldTitle: '',
  fieldType: 'text',
  confirmLabel: <Trans i18nKey="common.actions.confirm" />,
  fieldValue: 'Untitled',
}

export default FieldDialog
