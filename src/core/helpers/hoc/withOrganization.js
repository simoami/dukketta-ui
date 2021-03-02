import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { getDisplayName, compose } from 'recompose'
import { inject, Observer } from 'mobx-react'

const mapStateToProps = stores => ({
  getProfile: stores.userStore.getProfile,
  profile: stores.userStore.profile,
})

const withOrganization = BaseComponent => {
  const WithOrganization = ({ profile, getProfile, ...props }) => {
    useEffect(() => {
      !profile && getProfile()
    }, [profile, getProfile])
    const organization = profile?.currentMembership?.organization
    return (
      <Observer>
        {() => (
          <BaseComponent
            {...props}
            organization={organization}
          />
        )}
      </Observer>
    )
  }
  WithOrganization.displayName = `withOrganization(${getDisplayName(BaseComponent)})`

  return compose(
    inject(mapStateToProps),
  )(WithOrganization)
}

withOrganization.propTypes = {
  BaseComponent: PropTypes.any,
}

export default withOrganization
