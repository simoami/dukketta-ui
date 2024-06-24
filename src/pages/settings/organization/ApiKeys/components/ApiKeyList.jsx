import React, { useCallback } from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { makeStyles } from '@material-ui/core/styles'
import Table from '@material-ui/core/Table'
import TableRow from '@material-ui/core/TableRow'
import TableBody from '@material-ui/core/TableBody'
import TableCell from '@material-ui/core/TableCell'
import TableHead from '@material-ui/core/TableHead'
import IconButton from '@material-ui/core/IconButton'
import DeleteIcon from '@material-ui/icons/Delete'
import VisibilityIcon from '@material-ui/icons/Visibility'
import { openConfirmDialog } from '@/components/ConfirmationDialog'
import { Trans, useTranslation } from 'react-i18next'
import { formatDistanceToNow } from '@/core/helpers/common'
import { Link, withRouter, useRouteMatch } from 'react-router-dom'

const useStyles = makeStyles((theme) => ({
  root: {},
  leftIcon: {
    marginRight: theme.spacing(2),
  },
  danger: {
    color: theme.palette.error.main,
  },
  emptyTable: {
    ...theme.typography.caption,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 100,
  },
  actionIcon: {
    marginLeft: theme.spacing(0.5),
  },
}))

const ApiKeyList = ({ keys, onDelete, match }) => {
  const classes = useStyles()
  const { t } = useTranslation()
  const { path } = useRouteMatch()
  // cannot deactivate account owners and current user

  const handleDeleteApiKey = useCallback(
    (apiKey) => (e) => {
      openConfirmDialog({
        title: `Delete '${apiKey.name}'?`,
        message: 'Are you sure you want to delete this API key?',
        destructive: true,
        onConfirm: () => onDelete(apiKey),
      })
    },
    [onDelete],
  )

  const apiCount = useCallback(
    (count) => {
      count = count ? count.split(',').length : 0
      return t('organization.apiKeys.scopeCount', { count })
    },
    [t],
  )

  const restrictionCount = useCallback(
    (count1, count2) => {
      count1 = count1 ? count1.split(',').length : 0
      count2 = count2 ? count2.split(',').length : 0
      const count = count1 + count2
      return count > 0
        ? t('organization.apiKeys.restrictionCount', { count })
        : t('organization.apiKeys.noRestrictions')
    },
    [t],
  )

  return (
    <>
      <Table size="small" className={classes.table} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Access</TableCell>
            <TableCell>Restrictions</TableCell>
            <TableCell>Expiry</TableCell>
            <TableCell />
          </TableRow>
        </TableHead>
        <TableBody>
          {keys.map((key) => (
            <TableRow key={key.id}>
              <TableCell component="th" scope="row">
                {key.name}
              </TableCell>
              <TableCell>{apiCount(key.scopes)}</TableCell>
              <TableCell>
                {restrictionCount(key.ipRestrictions, key.referrerRestrictions)}
              </TableCell>
              <TableCell>
                {key.expiresAt ? formatDistanceToNow(key.expiresAt, { addSuffix: true }) : '—'}
              </TableCell>
              <TableCell align="right">
                <IconButton
                  className={classes.actionIcon}
                  component={Link}
                  to={`${path}/${key.id}`}
                >
                  <VisibilityIcon />
                </IconButton>
                <IconButton
                  className={cn(classes.actionIcon, classes.danger)}
                  onClick={handleDeleteApiKey(key)}
                >
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {!keys.length && (
        <div className={classes.emptyTable}>
          <Trans i18nKey="organization.apiKeys.noResults" />
        </div>
      )}
    </>
  )
}

ApiKeyList.propTypes = {
  keys: PropTypes.arrayOf(PropTypes.object),
  onDelete: PropTypes.func.isRequired,
}

export default withRouter(ApiKeyList)
