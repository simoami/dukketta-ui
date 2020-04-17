// import { useState, useEffect, useCallback } from 'react'

// export const usePlans = () => {
//   const [organization, setOrganization] = useState()
//   const [isLoading, setIsLoading] = useState(false)

//   useEffect(() => {
//     getOrganizations()
//   }, [getOrganizations])

//   const getOrganizations = useCallback(async () => {
//     try {
//       setIsLoading(true)
//       const resp = await getPlansApi()
//       setIsLoading(false)
//       if (resp.msg) {
//         dispatch(getPlanFailed('Something Went wrong'))
//       } else {
//         dispatch(getPlanSuccess(resp.plans))
//       }
//     } catch (err) {
//       setIsLoading(false)
//       dispatch(getPlanFailed('Something Went wrong'))
//     }
//   }, [])

//   return { organization, getOrganization, isLoading }
// }
