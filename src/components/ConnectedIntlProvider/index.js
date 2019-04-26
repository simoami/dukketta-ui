import React                            from 'react';
import PropTypes                        from 'prop-types';
import { IntlProvider, addLocaleData }  from 'react-intl';
import { inject, observer }             from 'mobx-react';
import { compose }                      from 'recompose';

// Translation
import en from 'react-intl/locale-data/en';
import fr from 'react-intl/locale-data/fr';
import enLocales from 'locales/en.json';
import frLocales from 'locales/fr.json';

const DEFAULT_LOCALE = 'en';
const messages = {
  'en-US': enLocales,
  en: enLocales,
  fr: frLocales
};

addLocaleData([...en, ...fr]);

const formats = {
  number: {
    percent: {
      style: 'percent',
      maximumFractionDigits: 2
    },
    decimal: {
      style: 'decimal',
      minimumFractionDigits: 2
    },
    currency: {
      style: 'currency',
      currency: 'USD',
      currencyDisplay: 'symbol',
      maximumFractionDigits: 2
    },
    'currency-report': {
      style: 'currency',
      currency: 'USD',
      currencyDisplay: 'symbol',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    },
    'currency-report-no-symbol': {
      style: 'decimal',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }
  },
  date: {
    'report-date-time': {
      year: 'numeric',
      month: 'long',
      day: '2-digit',
      hour: 'numeric',
      minute: 'numeric'
    }
  }
};

function resolveBrowserLocale(defaultLocale = DEFAULT_LOCALE) {
  // from http://blog.ksol.fr/user-locale-detection-browser-javascript/
  // Rely on the window.navigator object to determine user locale
  const { language, browserLanguage, userLanguage } = window.navigator;
  return (language || browserLanguage || userLanguage || defaultLocale).split(
    '-'
  )[0];
}

const ConnectedIntlProvider = ({ children, profile }) => {

  let locale = (profile && profile.language) || resolveBrowserLocale();
  if (!messages[locale]) {
    locale = DEFAULT_LOCALE;
  }
  return (
    <IntlProvider locale={locale} formats={formats} messages={messages[locale]} key={locale}>
      {children}
    </IntlProvider>
  );
};

ConnectedIntlProvider.propTypes = {
  children: PropTypes.any,
  profile: PropTypes.shape({
    language: PropTypes.string
  })
};

const mapStateToProps = stores => ({
  profile: stores.userStore.profile
});

export default compose(
  inject(mapStateToProps),
  observer
)(ConnectedIntlProvider);
