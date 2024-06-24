import React, { FC } from 'react'
import { inject, Observer } from 'mobx-react'
import cn from 'classnames'
import compose from '@shopify/react-compose'
import { Trans, useTranslation } from 'react-i18next'
// import { formatDistanceToNow, parseJSON } from 'date-fns'
import { makeStyles } from '@material-ui/core/styles'
import { yellow } from '@material-ui/core/colors'
import Table from '@material-ui/core/Table'
import TableRow from '@material-ui/core/TableRow'
import TableBody from '@material-ui/core/TableBody'
import TableCell from '@material-ui/core/TableCell'
import TableHead from '@material-ui/core/TableHead'
import IconButton from '@material-ui/core/IconButton'
import DeleteIcon from '@material-ui/icons/Delete'
import CheckCircleIcon from '@material-ui/icons/CheckCircle'
import ErrorIcon from '@material-ui/icons/ErrorOutline'
import StarIcon from '@material-ui/icons/Star'
import StarsIcon from '@material-ui/icons/Stars'
import { Tooltip } from '@material-ui/core'
import EmailOpenIcon from '@/components/SvgIcons/EmailOpen'
import { formatDistanceToNow } from '@/core/helpers/common'
import { useDeleteEmail, useEmails, useUpdateProfile } from '@/core/api/users'
import { openConfirmDialog } from '@/components/ConfirmationDialog'
import { Email } from '@/core/types'

const useStyles = makeStyles((theme) => ({
  nameContent: {
    display: 'flex',
    alignItems: 'center',
  },
  icon: {
    marginLeft: theme.spacing(1),
    width: 20,
    height: 20,
  },
  errorIcon: {
    color: theme.palette.error.light,
    background: 'white',
    borderRadius: '50%',
  },
  checkIcon: {
    color: theme.palette.success.dark,
    background: 'white',
    borderRadius: '50%',
  },
  starIcon: {
    color: yellow[900],
    background: 'white',
    borderRadius: '50%',
  },
  leftIcon: {
    marginRight: theme.spacing(2),
  },
  actionIcon: {
    marginLeft: theme.spacing(1 / 2),
  },
  danger: {
    color: theme.palette.error.light,
  },
  emptyTable: {
    ...theme.typography.caption,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 100,
  },
}))

interface FCProps {
  emails: Email[]
  resendEmailVerification: Function
}

const EmailList: FC<FCProps> = ({ resendEmailVerification }) => {
  const classes = useStyles()
  const { t } = useTranslation()
  const deleteEmail = useDeleteEmail('me')
  const updateProfile = useUpdateProfile()
  const emails = useEmails('me')

  const handleMakePrimary = (email: { id: string }) => async () => {
    await updateProfile.mutate({ primaryEmail: email.id })
    await emails.refetch()
  }

  const handleResendVerification = (email: { id: string }) => async () => {
    openConfirmDialog({
      title: <Trans>Make sure you&apos;ve checked your email</Trans>,
      message: (
        <Trans>
          We&apos;ve already sent you a link to verify your email. Make sure you&apos;ve looked in
          your Spam or Junk folders before requesting another link.
        </Trans>
      ),
      onConfirm: async () => {
        await resendEmailVerification('me', email.id)
      },
    })
  }

  const handleDeleteEmail = (email: { id: string }) => () => {
    openConfirmDialog({
      title: t('Are you sure you want to delete this email?'),
      message: t(
        "Deleting an email is not reversible, and you'll need to verify this email again if you add it back",
      ),
      destructive: true,
      onConfirm: async () => {
        await deleteEmail.mutate(email.id)
        await emails.refetch()
      },
    })
  }

  return (
    <Observer>
      {() => (
        <>
          <Table size="small" aria-label="email list">
            <TableHead>
              <TableRow>
                <TableCell>
                  <Trans>Email</Trans>
                </TableCell>
                <TableCell>
                  <Trans>Created</Trans>
                </TableCell>
                <TableCell align="right" />
              </TableRow>
            </TableHead>
            <TableBody>
              {emails.data?.map((email) => (
                <TableRow key={email.id}>
                  <TableCell>
                    <div className={classes.nameContent}>
                      {email.email}
                      {email.isVerified && (
                        <Tooltip title={<Trans>Verified</Trans>}>
                          <CheckCircleIcon className={cn(classes.icon, classes.checkIcon)} />
                        </Tooltip>
                      )}
                      {!email.isVerified && (
                        <Tooltip title={<Trans>Unverified</Trans>}>
                          <ErrorIcon className={cn(classes.icon, classes.errorIcon)} />
                        </Tooltip>
                      )}
                      {email.isPrimary && (
                        <Tooltip
                          title={
                            <Trans>
                              Primary Email - We send system emails to this address. If you
                              haven&apos;t selected a profile icon, we&apos;ll use this email
                              address for your Gravatar.
                            </Trans>
                          }
                        >
                          <StarsIcon className={cn(classes.icon, classes.starIcon)} />
                        </Tooltip>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>{formatDistanceToNow(email.createdAt, { addSuffix: true })}</TableCell>
                  <TableCell align="right">
                    {!email.isPrimary && email.isVerified && (
                      <Tooltip title={<Trans>Make primary</Trans>}>
                        <IconButton onClick={handleMakePrimary(email)}>
                          <StarIcon />
                        </IconButton>
                      </Tooltip>
                    )}
                    {!email.isVerified && (
                      <Tooltip title={<Trans>Resend verification</Trans>}>
                        <IconButton
                          onClick={handleResendVerification(email)}
                          className={classes.actionIcon}
                        >
                          <EmailOpenIcon />
                        </IconButton>
                      </Tooltip>
                    )}
                    <Tooltip title={<Trans>Delete email</Trans>}>
                      <IconButton
                        onClick={handleDeleteEmail(email)}
                        className={cn(classes.actionIcon, classes.danger)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {!emails.data?.length && <div className={classes.emptyTable}>No records to display</div>}
        </>
      )}
    </Observer>
  )
}

const mapStateToProps = (stores: any) => ({
  resendEmailVerification: stores.userStore.resendEmailVerification,
})

export default compose(inject(mapStateToProps))(EmailList)
