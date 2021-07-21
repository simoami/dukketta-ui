import React from 'react'
import { createShallow } from '@material-ui/core/test-utils'
import { observable } from 'mobx'
import { Provider } from 'mobx-react'
import App from './index'

describe('App', () => {
  let userStore
  let authStore
  let organizationStore

  beforeEach(() => {
    // turn off strict mode when testing with mock store

    userStore = observable({
      profile: { id: '1' },
    })

    organizationStore = observable({
      items: [],
    })

    authStore = observable({
      loggedIn: true,
    })
  })

  // it('shallow renders App without crashing', () => {
  //   const shallow = createShallow();
  //   expect(shallow(<App/>));
  // });

  // it('renders App without crashing', () => {
  //   const render = createRender({ untilSelector: true })
  //   const rendered = render(
  //     <Provider
  //       userStore={userStore}
  //       authStore={authStore}
  //       organizationStore={organizationStore}
  //     >
  //       <ThemeProvider theme={theme}>
  //         <App />
  //       </ThemeProvider>
  //     </Provider>
  //   )
  //   expect(rendered).toBeDefined()
  // })

  it('should render to static HTML', () => {
    const shallow = createShallow()
    expect(shallow(
      <Provider
        userStore={userStore}
        authStore={authStore}
        organizationStore={organizationStore}
      >
        <App />
      </Provider>,
    ).text()).toEqual('<inject-App />')
  })
})
