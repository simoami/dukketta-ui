import React                            from 'react';
import PropTypes                        from 'prop-types';
import { resolveBrowserLocale }         from 'core/helpers/common';
import { IntlProvider, addLocaleData }  from 'react-intl';
import { inject, observer }             from 'mobx-react';

// Translation
import en from 'react-intl/locale-data/en';
import fr from 'react-intl/locale-data/fr';
import enTranslations from 'translations/en.json';
import frTranslations from 'translations/fr.json';

const messages = {
  'en-US': enTranslations,
  en: enTranslations,
  fr: frTranslations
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

const mapStateToProps = stores => ({
  profile: stores.userStore.profile
});

@inject(mapStateToProps) @observer
class ConnectedIntlProvider extends React.Component {
  render() {
    let { children, profile } = this.props;
    const locale = (profile && profile.language) || resolveBrowserLocale();
    return (
      <IntlProvider locale={locale} formats={formats} messages={messages[locale]} key={locale}>
        {children}
      </IntlProvider>
    );
  }
}

ConnectedIntlProvider.propTypes = {
  children: PropTypes.any
};

export default ConnectedIntlProvider;
