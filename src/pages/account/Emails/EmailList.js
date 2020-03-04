import React, { useCallback } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { compose } from 'recompose'
import cn from 'classnames'
// import { formatDistanceToNow, parseJSON } from 'date-fns'
import { formatDistanceToNow, parseISO } from 'date-fns'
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
import { openConfirmDialog } from 'components/ConfirmationDialog'
import { Tooltip } from '@material-ui/core'
import EmailOpenIcon from 'components/SvgIcons/EmailOpen'
import { Trans, useTranslation } from 'react-i18next'

const useStyles = makeStyles(theme => ({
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

const EmailList = ({ emails, deleteEmail, getEmails, updateProfile, resendEmailVerification }) => {
  const classes = useStyles()
  const { t } = useTranslation()

  const loadData = useCallback(async () => {
    await getEmails('me')
  }, [getEmails])

  const handleMakePrimary = email => async () => {
    await updateProfile({ primaryEmail: email.id })
    loadData()
  }

  const handleResendVerification = email => async () => {
    openConfirmDialog({
      title: <Trans>Make sure you&apos;ve checked your email</Trans>,
      message: <Trans>We&apos;ve already sent you a link to verify your email. Make sure you&apos;ve looked in your Spam or Junk folders before requesting another link.</Trans>,
      onConfirm: async () => {
        await resendEmailVerification('me', email.id)
      },
    })
  }

  const handleDeleteEmail = email => () => {
    openConfirmDialog({
      title: t('Are you sure you want to delete this email?'),
      message: t('Deleting an email is not reversible, and you\'ll need to verify this email again if you add it back'),
      destructive: true,
      onConfirm: async () => {
        await deleteEmail('me', email.id)
        await loadData()
      },
    })
  }

  return (
    <Observer>
      {() => (
        <>
          <Table size="small" className={classes.table} aria-label="email list">
            <TableHead>
              <TableRow>
                <TableCell><Trans>Email</Trans></TableCell>
                <TableCell><Trans>Created</Trans></TableCell>
                <TableCell align="right" />
              </TableRow>
            </TableHead>
            <TableBody>
              {emails.map(email => (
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
                        <Tooltip title={<Trans>Primary Email - We send system emails to this address. If you haven&apos;t selected a profile icon, we&apos;ll use this email address for your Gravatar.</Trans>}>
                          <StarsIcon className={cn(classes.icon, classes.starIcon)} />
                        </Tooltip>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    {formatDistanceToNow(parseISO(email.createdAt), { addSuffix: true })}
                  </TableCell>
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
                        <IconButton onClick={handleResendVerification(email)} className={classes.actionIcon}>
                          <EmailOpenIcon />
                        </IconButton>
                      </Tooltip>
                    )}
                    <Tooltip title={<Trans>Delete email</Trans>}>
                      <IconButton onClick={handleDeleteEmail(email)} className={cn(classes.actionIcon, classes.danger)}>
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {!emails.length && (<div className={classes.emptyTable}>No records to display</div>)}
        </>
      )}
    </Observer>
  )
}

EmailList.propTypes = {
  emails: PropTypes.arrayOf(PropTypes.object),
  getEmails: PropTypes.func.isRequired,
  updateProfile: PropTypes.func.isRequired,
  deleteEmail: PropTypes.func.isRequired,
}

const mapStateToProps = stores => ({
  emails: stores.userStore.emails,
  getEmails: stores.userStore.getEmails,
  updateProfile: stores.userStore.updateProfile,
  deleteEmail: stores.userStore.deleteEmail,
  resendEmailVerification: stores.userStore.resendEmailVerification,
})

export default compose(
  inject(mapStateToProps)
)(EmailList)
