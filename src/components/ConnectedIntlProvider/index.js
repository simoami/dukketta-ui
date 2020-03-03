import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { IntlProvider, addLocaleData } from 'react-intl'
import { inject, Observer } from 'mobx-react'
import { compose } from 'recompose'
// import { setLocale } from 'yup';
// import { useStore, useObservable } from 'core/contexts';
import ComponentLoader from 'components/ComponentLoader'
// Translation
import intlEn from 'react-intl/locale-data/en'
import intlFr from 'react-intl/locale-data/fr'

const DEFAULT_LOCALE = 'en'
const localeMapping = {
  'en-us': 'en',
  'fr-fr': 'fr',
  en: 'en',
  fr: 'fr',
}
const formats = {
  number: {
    percent: {
      style: 'percent',
      maximumFractionDigits: 2,
    },
    decimal: {
      style: 'decimal',
      minimumFractionDigits: 2,
    },
    currency: {
      style: 'currency',
      currency: 'USD',
      currencyDisplay: 'symbol',
      maximumFractionDigits: 2,
    },
    'currency-report': {
      style: 'currency',
      currency: 'USD',
      currencyDisplay: 'symbol',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    },
    'currency-report-no-symbol': {
      style: 'decimal',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    },
  },
  date: {
    'report-date-time': {
      year: 'numeric',
      month: 'long',
      day: '2-digit',
      hour: 'numeric',
      minute: 'numeric',
    },
    'audit-date-time': {
      year: 'numeric',
      month: 'long',
      day: '2-digit',
      hour: 'numeric',
      minute: 'numeric',
    },
  },
}

addLocaleData([...intlEn, ...intlFr])

function resolveBrowserLocale(defaultLocale = DEFAULT_LOCALE) {
  // from http://blog.ksol.fr/user-locale-detection-browser-javascript/
  // Rely on the window.navigator object to determine user locale
  const { language, browserLanguage, userLanguage } = window.navigator
  return (language || browserLanguage || userLanguage || defaultLocale).split(
    '-'
  )[0]
}

const getLocale = value => {
  const locale = value || resolveBrowserLocale()
  return localeMapping[locale] || DEFAULT_LOCALE
}

const useLocale = locale => {
  const [messages, setMessages] = useState(null)

  const setLocaleFn = (locale = 'en') => {
    setMessages(null)

    let intlBundle
    let messageBundle
    let validationBundle

    if (locale === 'fr') {
      // intlBundle = import(/*webpackChunkName: "intl-fr"*/ 'react-intl/locale-data/fr');
      messageBundle = import(
        /* webpackChunkName: "locales-fr" */ 'locales/fr.json'
      )
      validationBundle = import(
        /* webpackChunkName: "validation-fr" */ 'locales/validation/fr.js'
      )
    } else {
      // intlBundle = import(/*webpackChunkName: "intl-en"*/ 'react-intl/locale-data/en');
      messageBundle = import(
        /* webpackChunkName: "locales-en" */ 'locales/en.json'
      )
      validationBundle = import(
        /* webpackChunkName: "validation-en" */ 'locales/validation/en.js'
      )
    }
    Promise.all([messageBundle, validationBundle, intlBundle]).then(res => {
      // const intl = res[2]||[];
      // addLocaleData([...intlEn, ...intlFr]);
      // moment.locale(this.state.locale);
      // setLocale(res[1]);
      setMessages(res[0])
    })
  }

  useEffect(() => {
    setLocaleFn(locale)
  }, [locale])

  return messages
}

const ConnectedIntlProvider = ({ profile, children }) => {
  // const userStore = useStore(stores => stores.userStore);
  // const { profile } = userStore;

  const locale = getLocale(profile && profile.language)
  const messages = useLocale(locale)

  return (
    <Observer>
      {() => {
        return messages
          ? (
            <IntlProvider
              key={locale}
              locale={locale}
              formats={formats}
              messages={messages}
            >
              {children}
            </IntlProvider>
          )
          : (
            <ComponentLoader isLoading pastDelay />
          )
      }}
    </Observer>
  )
}

ConnectedIntlProvider.propTypes = {
  children: PropTypes.any,
  profile: PropTypes.shape({
    language: PropTypes.string,
  }),
}

const mapStateToProps = stores => ({
  profile: stores.userStore.profile,
})

export default compose(inject(mapStateToProps))(ConnectedIntlProvider)
