import React, { FC } from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { makeStyles, Tooltip } from '@material-ui/core'
import { useTranslation } from 'react-i18next'
import Tag from '@/components/Tag'
import { orange, purple, teal } from '@material-ui/core/colors'
import CircleIndicator from './CircleIndicator'

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'inline-flex',
    alignItems: 'center',
    marginLeft: theme.spacing(0.75),
    position: 'relative',
    top: -1,
  },
  tag: {
    padding: theme.spacing(0.5, 0.75),
  },
}))

const indicatorColors = {
  alpha: orange[500],
  beta: purple[400],
  new: teal[400],
}

interface FeatureBadgeProps {
  className?: string
  type: 'alpha' | 'beta' | 'new'
  variant?: 'indicator' | 'badge'
  title?: string
  noTooltip?: boolean
}

const FeatureBadge: FC<FeatureBadgeProps> = ({
  className,
  type,
  variant = 'badge',
  title,
  noTooltip,
  ...props
}) => {
  const classes = useStyles()
  const { t } = useTranslation()

  const defaultTitles = {
    alpha: t('This feature is in alpha and may be unstable'),
    beta: t('This feature is in beta and may change in the future'),
    new: t('This is a new feature'),
  }

  const labels = {
    alpha: t('alpha'),
    beta: t('beta'),
    new: t('new'),
  }

  return (
    <div className={cn(classes.root, className)} {...props}>
      <Tooltip
        title={title ?? defaultTitles[type]}
        disableFocusListener={noTooltip}
        disableHoverListener={noTooltip}
        disableTouchListener={noTooltip}
        placement="right"
      >
        {variant === 'badge' ? (
          <Tag className={classes.tag} priority={type}>
            {labels[type]}
          </Tag>
        ) : (
          <CircleIndicator color={indicatorColors[type]} size={8} />
        )}
      </Tooltip>
    </div>
  )
}

// const StyledTag = styled(Tag)`
//   padding: 3px ${space(0.75)};
// `

FeatureBadge.propTypes = {
  className: PropTypes.string,
  // type: PropTypes.oneOf(['alpha', 'beta', 'new']),
  variant: PropTypes.oneOf(['indicator', 'badge']),
  title: PropTypes.string,
  noTooltip: PropTypes.bool,
}

export default FeatureBadge
