import React              from 'react';
import EmptyState         from 'components/EmptyState';
import BrokenReportImage  from 'components/SvgIcons/BrokenReport';

class ErrorBoundary extends React.Component {

  state = {
    hasError: false
  };

  componentDidCatch(error) {
    // Display fallback UI
    this.setState({ hasError: true });
    // You can also log the error to an error reporting service
    console.error(error);
  }

  render() {

    if (this.state.hasError) {
      // Render a friendly Error
      const emptyStateProps = {
        header: 'Something went wrong :(',
        description: 'Please try again.',
        image: <BrokenReportImage />,
        imageWidth: 80,
        imageHeight: 80
      };
      return <EmptyState {...emptyStateProps} />;
    }
    return this.props.children;
  }
}
export default ErrorBoundary;
