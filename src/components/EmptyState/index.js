import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { withStyles } from '@material-ui/core/styles'
import Typography from '@material-ui/core/Typography'
import CircularProgress from '@material-ui/core/CircularProgress'

const styles = theme => {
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
      maxWidth: props => props.maxWidth,
      maxHeight: props => props.maxHeight,
      margin: `0 auto ${unit * 2}px`,
      display: 'block',
    },
    wideImage: {
      maxWidth: props => props.maxWidth,
      maxHeight: props => props.maxHeight,
      margin: `0 auto ${unit * 4}px`,
      display: 'block',
    },
    spinnerContainer: {
      // marginLeft: unit * 2,
      width: unit * 3,
    },
  }
}

const EmptyState = ({
  classes,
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
  ...props
}) => {
  const isNarrow = size === 'narrow'
  const actionsContainer =
    primaryAction || secondaryAction || isLoading ? (
      <div className={classes.actionsContainer}>
        {primaryAction}
        {secondaryAction}
        {isLoading && (
          <div className={classes.spinnerContainer}>
            <CircularProgress color="inherit" size={24} />
          </div>
        )}
      </div>
    ) : null

  let image = null
  if (imageProp && React.isValidElement(imageProp)) {
    image = React.cloneElement(imageProp, {
      className: classNames(imageProp.props.className, {
        [classes.narrowImage]: isNarrow,
        [classes.wideImage]: !isNarrow,
      }),
      style: {
        width: imageWidth,
        height: imageHeight,
        maxWidth: maxImageWidth,
        maxHeight: maxImageHeight,
      },
    })
  }

  return (
    <div
      className={
        isNarrow ? classes.narrowContainer : classes.wideContainer
      }
      {...props}
    >
      {image}
      {!image && imageUrl && (
        <img
          className={classes.image}
          src={imageUrl}
          width={imageWidth}
          height={imageHeight}
          maxWidth={maxImageWidth}
          maxHeight={maxImageHeight}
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
  header: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.element,
  ]),
  /** The main block of text that holds some additional information. */
  description: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.element,
  ]),
  /** It affects the width of the main container of this component, "wide" is a default one. */
  size: PropTypes.oneOf(['wide', 'narrow']),
  /** Image that will be shown above the title. The larger side of this image will be shrunk to 160px. */
  imageUrl: PropTypes.string,
  /** image component as replacement */
  image: PropTypes.element,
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
}

export default withStyles(styles, { name: 'EmptyState' })(EmptyState)
