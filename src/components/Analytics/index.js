import { useEffect } from 'react'
import PropTypes from 'prop-types'
import { inject } from 'mobx-react'

const Analytics = ({ profile }) => {
  useEffect(() => {
    if (profile) initPendo(profile)
  }, [profile])
  return null
}

Analytics.propTypes = {
  profile: PropTypes.object,
}

const mapToProps = stores => ({
  profile: stores.userStore.profile,
})

export default inject(mapToProps)(Analytics)

export const initPendo = (profile) => {
  if (!profile) return
  window.pendo.initialize({
    visitor: {
      id: profile.id, // Required if user is logged in
      // email:        // Recommended if using Pendo Feedback, or NPS Email
      full_name: profile.name,
      role: profile.user?.currentMembership?.role.name,
      // You can add any additional visitor level key-values here,
      // as long as it's not one of the above reserved names.
    },

    account: {
      id: profile.user?.currentMembership?.organization.id, // Highly recommended
      name: profile.user?.currentMembership?.organization.name, // Optional
      // is_paying:    // Recommended if using Pendo Feedback
      // monthly_value:// Recommended if using Pendo Feedback
      planLevel: profile.user?.currentMembership?.organization.planId,
      planPrice: profile.user?.currentMembership?.organization.price,
      // creationDate: // Optional
      // You can add any additional account level key-values here,
      // as long as it's not one of the above reserved names.
    },
  })
}
