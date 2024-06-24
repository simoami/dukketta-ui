import React, { FC, ReactElement, ReactNode } from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { makeStyles, Theme } from '@material-ui/core/styles'
import Typography from '@material-ui/core/Typography'
import CircularProgress from '@material-ui/core/CircularProgress'

const useStyles = makeStyles<Theme, { maxWidth?: number; maxHeight?: number }>((theme) => {
  const unit = theme.spacing(1)
  const columnWidth = unit * 8
  const gutter = unit * 2

  const wideContainerWidth = columnWidth * 6 + gutter * 5
  const narrowContainerWidth = columnWidth * 4 + gutter * 3

  return {
    actionsContainer: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      // paddingLeft: 5 * theme.spacing(1),
      marginBottom: theme.spacing(1),
      '& > *:not(:last-child)': {
        marginRight: theme.spacing(1),
      },
    },
    wideContainer: {
      margin: '20vh auto',
      textAlign: 'center',
      maxWidth: wideContainerWidth,
    },
    narrowContainer: {
      margin: '3vh auto',
      textAlign: 'center',
      maxWidth: narrowContainerWidth,
    },
    header: {
      marginTop: 0,
      marginBottom: unit * 2,
    },
    description: {
      marginTop: 0,
      marginBottom: unit * 3,
    },
    narrowImage: {
      maxWidth: (props) => props.maxWidth,
      maxHeight: (props) => props.maxHeight,
      margin: `0 auto ${unit * 2}px`,
      display: 'block',
    },
    wideImage: {
      maxWidth: (props) => props.maxWidth,
      maxHeight: (props) => props.maxHeight,
      margin: `0 auto ${unit * 4}px`,
      display: 'block',
    },
    animate: {
      animation: '$bounce 1s .5s',
    },
    '@keyframes bounce': {
      '0%': { transform: 'scale(1.25); opacity: 1' },
      '50%': { transform: 'scale(1.75); opacity: 0.7' },
      '60%': { transform: 'scale(0.75); opacity: 1' },
      '80%': { transform: 'scale(1.05)' },
      '100%': { transform: 'scale(1)' },
    },
  }
})

interface EmptyStateProps {
  header: ReactNode
  description?: ReactNode
  size?: 'wide' | 'narrow'
  image: ReactElement<{ className?: string; style: Record<string, any> }>
  imageUrl?: string
  imageWidth?: number
  imageHeight?: number
  maxImageWidth?: number
  maxImageHeight?: number
  primaryAction?: ReactNode
  secondaryAction?: ReactNode
  tertiaryAction?: ReactNode
  isLoading?: boolean
  animate?: boolean
}
const EmptyState: FC<EmptyStateProps> = ({
  header,
  description,
  size = 'wide',
  image: imageProp,
  imageUrl,
  imageWidth,
  imageHeight,
  maxImageWidth = 200,
  maxImageHeight = 200,
  primaryAction,
  secondaryAction,
  tertiaryAction,
  isLoading,
  animate,
  ...props
}) => {
  const classes = useStyles({})
  const isNarrow = size === 'narrow'
  const actionsContainer =
    primaryAction || secondaryAction ? (
      <div className={classes.actionsContainer}>
        {primaryAction}
        {secondaryAction}
      </div>
    ) : null

  let image = null
  if (imageProp && React.isValidElement(imageProp)) {
    image = React.cloneElement(imageProp, {
      className: cn(imageProp.props.className, {
        [classes.narrowImage]: isNarrow,
        [classes.wideImage]: !isNarrow,
        [classes.animate]: animate,
      }),
      style: {
        width: imageWidth,
        height: imageHeight,
        maxWidth: maxImageWidth,
        maxHeight: maxImageHeight,
      },
    })
  } else if (isLoading) {
    image = (
      <CircularProgress
        className={cn({
          [classes.narrowImage]: isNarrow,
          [classes.wideImage]: !isNarrow,
        })}
        disableShrink
        size={48}
        thickness={2}
      />
    )
  }

  return (
    <div className={isNarrow ? classes.narrowContainer : classes.wideContainer} {...props}>
      {image}
      {!image && imageUrl && (
        <img
          src={imageUrl}
          width={imageWidth}
          height={imageHeight}
          // maxWidth={maxImageWidth}
          // maxHeight={maxImageHeight}
        />
      )}
      <Typography variant="h5" className={classes.header}>
        {header}
      </Typography>
      {description && (
        <Typography variant="body1" className={classes.description}>
          {description}
        </Typography>
      )}
      {actionsContainer}
      {tertiaryAction}
    </div>
  )
}

EmptyState.propTypes = {
  /** Title that briefly describes the page to the user. */
  header: PropTypes.oneOfType([PropTypes.string, PropTypes.element]),
  /** The main block of text that holds some additional information. */
  description: PropTypes.oneOfType([PropTypes.string, PropTypes.element]),
  /** It affects the width of the main container of this component, "wide" is a default one. */
  size: PropTypes.oneOf(['wide', 'narrow']),
  /** Image that will be shown above the title. The larger side of this image will be shrunk to 160px. */
  imageUrl: PropTypes.string,
  /** image component as replacement */
  // image: PropTypes.element,
  /** Width (in pixels) of the image, default value is 160. */
  imageWidth: PropTypes.number,
  /** Height (in pixels) of the image, default value is 160. */
  imageHeight: PropTypes.number,
  /** Maximum width (in pixels) of the image, default value is 160. */
  maxImageWidth: PropTypes.number,
  /** Maximum height (in pixels) of the image, default value is 160. */
  maxImageHeight: PropTypes.number,
  /** Primary action button for the page, usually it will be something like "Create" (or "Retry" for error pages). */
  primaryAction: PropTypes.element,
  /** Secondary action button for the page. */
  secondaryAction: PropTypes.element,
  /** Button with link to some external resource like documentation or tutorial, it will be opened in a new tab. */
  tertiaryAction: PropTypes.element,
  /** Shows spinner next to the action buttons. Primary and secondary action buttons are disabled when this prop is set to true. */
  isLoading: PropTypes.bool,
  /** Animate the image on first render. defauls to false */
  animate: PropTypes.bool,
}

export default EmptyState
