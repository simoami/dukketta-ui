import React, { useCallback, useEffect } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { compose } from 'recompose'
import Typography from '@material-ui/core/Typography'
import { makeStyles } from '@material-ui/core/styles'
import Button from 'components/Button'
import { Trans } from 'react-i18next'
import { Paper, Toolbar } from '@material-ui/core'
import AddIcon from '@material-ui/icons/Add'
import EmailList from './EmailList'
import AddEmailDialog, { openDialog } from './AddEmailDialog'

const useStyles = makeStyles(theme => ({
  sectionTitle: {
    marginBottom: theme.spacing(2),
    '&:not(:first-child)': {
      marginTop: theme.spacing(6),
    },
  },
  toolbar: {
    margin: theme.spacing(1, 0),
  },
  button: {
    marginRight: theme.spacing(1),
  },
  actionBar: {
    marginTop: theme.spacing(2),
  },
  content: theme.mixins.gutters({
    paddingTop: 25,
    paddingBottom: 25,
  }),
}))

function EmailAddresses({ emails, getEmails, addEmail }) {
  const classes = useStyles()

  const loadData = useCallback(async () => {
    await getEmails('me')
  }, [getEmails])

  const handleAddEmail = useCallback(
    () => {
      openDialog({
        value: '',
        onConfirm: async v => {
          await addEmail('me', v)
          await getEmails('me')
        },
      })
    },
    [addEmail, getEmails],
  )

  useEffect(() => {
    loadData()
  }, [loadData])

  return (
    <Observer>
      {() => (
        <div className={classes.content}>
          <Typography variant="h6" className={classes.sectionTitle}>
            <Trans i18nKey="account.profile.section.emailAddresses" />
          </Typography>
          <Typography variant="body1">
            <Trans i18nKey="account.profile.emailAddresses.description" />
          </Typography>
          <Toolbar disableGutters className={classes.toolbar}>
            <span style={{ flex: 1 }} />
            <Button
              color="primary"
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleAddEmail}
            >
              <Trans>Add Email</Trans>
            </Button>
          </Toolbar>
          <Paper>
            <EmailList emails={emails} />
          </Paper>
          <AddEmailDialog />
        </div>
      )}
    </Observer>
  )
}

EmailAddresses.propTypes = {
  emails: PropTypes.array,
  getEmails: PropTypes.func.isRequired,
  addEmail: PropTypes.func.isRequired,
}

const mapStateToProps = stores => ({
  emails: stores.userStore.emails,
  getEmails: stores.userStore.getEmails,
  addEmail: stores.userStore.addEmail,
})

export default compose(inject(mapStateToProps))(EmailAddresses)
