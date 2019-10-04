import React from 'react'
import { /* createShallow, */ createRender } from '@material-ui/core/test-utils'
import { observable } from 'mobx'
import { Provider } from 'mobx-react'
import App from './index'

describe('App', () => {
  let notificationStore
  let userStore
  let authStore
  let accountStore

  beforeEach(() => {
    // turn off strict mode when testing with mock store

    notificationStore = observable({
      type: 'info',
      message: '',
      show: false,
      duration: 2000,
      info: () => {},
      success: () => {},
      warning: () => {},
      error: () => {},
    })

    userStore = observable({
      profile: { id: '1' },
    })

    accountStore = observable({
      accounts: [],
    })

    authStore = observable({
      loggedIn: true,
    })
  })

  // it('shallow renders App without crashing', () => {
  //   const shallow = createShallow();
  //   expect(shallow(<App/>));
  // });

  it('renders App without crashing', () => {
    const render = createRender({ untilSelector: true })
    const rendered = render(
      <Provider
        notificationStore={notificationStore}
        userStore={userStore}
        authStore={authStore}
        accountStore={accountStore}
      >
        <App />
      </Provider>
    )
    expect(rendered).toBeDefined()
  })

  // it('should render to static HTML', () => {
  //   const shallow = createShallow();
  //   expect(shallow(<App />).text()).toEqual('<HashRouter />');
  // });
})
