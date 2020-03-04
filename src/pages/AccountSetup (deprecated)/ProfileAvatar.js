import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core/styles'
import { fade } from '@material-ui/core/styles/colorManipulator'
import Avatar from '@material-ui/core/Avatar'
import PersonIcon from '@material-ui/icons/Person'

const useStyles = makeStyles(theme => ({
  avatar: {
    border: `1px dashed ${theme.palette.text.secondary}`,
    backgroundColor: theme.standards.colors.gray[200],
    color: theme.palette.text.secondary,
    transition: theme.transitions.create('all', {
      duration: theme.transitions.duration.standard * 2,
      easing: theme.transitions.easing.cinematic,
    }),
    '&:hover,&:focus': {
      border: `1px solid ${theme.palette.secondary.main}`,
      '& $label': {
        opacity: 1,
      },
    },
  },
  input: {
    width: 0.1,
    height: 0.1,
    opacity: 0,
    overflow: 'hidden',
    position: 'absolute',
    zIndex: -1,
    // display: 'block',
    // borderRadius: '50%',
    // width: '100%',
    // height: '100%',
    // cursor: 'pointer',
    // zIndex: 2,
  },
  label: {
    fontSize: theme.typography.caption.fontSize,
    backgroundColor: fade(theme.palette.primary.main, 0.7),
    color: theme.palette.common.white,
    width: '100%',
    height: '100%',
    position: 'absolute',
    zIndex: 2,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0,
  },
}))

const ProfileAvatar = ({
  img,
  src,
  label = 'Edit',
  disabled,
  fileTypes = 'image/*',
  id = 'avatar-file-input',
  onImageLoad,
}) => {
  const classes = useStyles()
  const [, setAvatarFile] = useState(null)
  const [avatarImage, setAvatarImage] = useState('')
  const init = () => { }
  const onFileLoad = e => {
    e.preventDefault()
    const reader = new FileReader()
    const file = e.target.files[0]

    const image = new Image()

    reader.onloadend = () => {
      image.src = reader.result
      setAvatarFile(file)
      setAvatarImage(image)
      if (image.complete) return init()
      image.onload = () => init()
    }
    reader.readAsDataURL(file)
  }
  useEffect(() => {
    const image = img || new Image()
    if (!img && src) image.src = src
    setAvatarImage(image)
    image.onload = () => {
      onImageLoad && onImageLoad(image)
      init()
    }
  }, [img, onImageLoad, src])

  return (
    <Avatar
      className={classes.avatar}
      src={avatarImage && avatarImage.src}
    >
      <PersonIcon />
      <input
        id={id}
        name={id}
        className={classes.input}
        type="file"
        onChange={onFileLoad}
        disabled={disabled}
        accept={fileTypes}
      />
      <label htmlFor={id} className={classes.label}>{label}</label>

    </Avatar>
  )
}

ProfileAvatar.propTypes = {
  ...Avatar.propTypes,
  fileTypes: PropTypes.string,
  disabled: PropTypes.bool,
  label: PropTypes.string,
  id: PropTypes.string,
  // onFinished: PropTypes.func,
  // onStart: PropTypes.func,
  // onProgress: PropTypes.func,
}

export default ProfileAvatar
