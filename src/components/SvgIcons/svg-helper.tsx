import React, { ReactNode } from 'react'
import SvgIcon, { SvgIconProps } from '@material-ui/core/SvgIcon'

export function createSvgIcon(path: ReactNode, displayName: string, other?: SvgIconProps) {
  const Component = React.memo(
    React.forwardRef((props: SvgIconProps, ref: SvgIconProps['ref']) => (
      <SvgIcon {...other} {...props} data-mui-test={`${displayName}Icon`} ref={ref}>
        {path}
      </SvgIcon>
    )),
  )

  if (!import.meta.env.PROD) {
    Component.displayName = `${displayName}Icon`
  }

  return Component
}
