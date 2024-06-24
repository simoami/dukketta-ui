import React, { useCallback, useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import useMediaQuery from '@material-ui/core/useMediaQuery'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  Button,
  makeStyles,
  Grid,
  Link,
} from '@material-ui/core'
import { Trans } from 'react-i18next'
import copy from 'copy-to-clipboard'
import compose from '@shopify/react-compose'
import { inject } from 'mobx-react'

const baseUrl = `${import.meta.env.VITE_API_SERVER_URL}${import.meta.env.VITE_API_SERVER_BASE_PATH}`

const useStyles = makeStyles((theme) => ({
  summary: {
    marginBottom: theme.spacing(4),
  },
  content: {
    marginBottom: theme.spacing(4),
  },
  codes: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: theme.spacing(2),
    padding: 0,
    '& li': {
      textAlign: 'center',
      width: '20%',
      margin: '0 0 1rem 0',
      padding: 0,
      listStyle: 'none',
    },
  },
  button: {
    marginRight: theme.spacing(2),
  },
}))

const BackupCodesDialog = ({ open, onClose, getBackupCodes, ...props }) => {
  const classes = useStyles()
  const fullscreen = useMediaQuery((theme) => theme.breakpoints.down('xs'))
  const [copied, setCopied] = useState(false)
  const [backupCodes, setBackupCodes] = useState([])
  const handleCopyToClipboard = useCallback(() => {
    copy(`${backupCodes.map((c) => c.code).join('\n')}\n\n`)
    setCopied(true)
  }, [backupCodes])

  const loadData = useCallback(async () => {
    const backupCodes = await getBackupCodes()
    setBackupCodes(backupCodes)
  }, [getBackupCodes])

  useEffect(() => {
    open && loadData()
  }, [open, loadData])

  return (
    <Dialog
      open={!!open}
      onClose={onClose}
      disableAutoFocus
      maxWidth="xs"
      fullScreen={fullscreen}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      {...props}
    >
      <DialogTitle>
        <Trans i18nKey="account.security.section.2fa.backupCodesDialog.title" />
      </DialogTitle>
      <DialogContent>
        <Grid container spacing={2}>
          <Grid item xs={12} container justify="center" className={classes.content}>
            <Typography variant="body1" className={classes.summary}>
              <Trans i18nKey="account.security.section.2fa.backupCodesDialog.summary" />
            </Typography>
            <ul className={classes.codes}>
              {backupCodes &&
                backupCodes.map((code, i) => (
                  <li key={`k${code.code}${i}`}>
                    <code>{code.code}</code>
                  </li>
                ))}
            </ul>
            <form target="_blank" method="GET" action={`${baseUrl}/users/me/backup-codes`} download>
              <input type="hidden" name="filename" value="dukketta-backup-codes.txt" />

              <Button
                variant="outlined"
                color="secondary"
                component={Link}
                href={`${baseUrl}/users/me/backup-codes?filename=dukketta-backup-codes.txt`}
                target="_blank"
                download
                className={classes.button}
              >
                <Trans i18nKey="account.security.section.2fa.backupCodesDialog.downloadButton.label" />
              </Button>
              <Button variant="outlined" onClick={handleCopyToClipboard} color="secondary">
                {copied ? (
                  <Trans i18nKey="account.security.section.2fa.backupCodesDialog.copyButton.copied" />
                ) : (
                  <Trans i18nKey="account.security.section.2fa.backupCodesDialog.copyButton.label" />
                )}
              </Button>
            </form>
          </Grid>
          <Grid item xs={12}>
            <Button onClick={onClose} fullWidth variant="outlined" color="primary">
              <Trans i18nKey="account.security.section.2fa.backupCodesDialog.closeButton.label" />
            </Button>
          </Grid>
        </Grid>
      </DialogContent>
    </Dialog>
  )
}

BackupCodesDialog.propTypes = {
  open: PropTypes.bool,
  getBackupCodes: PropTypes.func.isRequired,
}

const mapStateToProps = (stores) => ({
  getBackupCodes: stores.userStore.getBackupCodes,
})

export default compose(inject(mapStateToProps))(BackupCodesDialog)
