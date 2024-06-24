import React, { PropsWithChildren, ReactElement, ReactNode } from 'react'
import * as Sentry from '@sentry/browser'
import EmptyState from '@/components/EmptyState'
import Button from '@material-ui/core/Button'
import NotFoundImage from '@/components/SvgIcons/EmptyStates/NotFound'
import ServerErrorImage from '@/components/SvgIcons/EmptyStates/ServerError'
import ForbiddenImage from '@/components/SvgIcons/EmptyStates/Forbidden'

type ErrorPage = '401' | '403' | '404' | '504' | '500'

type ResponseError = Error & { response?: { status: number } }

interface EmptyStateProps {
  header: string
  description: string
  image: ReactElement
  imageWidth: number
  imageHeight: number
  primaryAction?: ReactNode
  secondaryAction?: ReactNode
}

interface ErrorBoundaryProps extends PropsWithChildren {
  error?: ResponseError
  errorPage: ErrorPage
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps> {
  state = {
    errorPage: null,
    eventId: null,
    error: null,
  }

  componentDidCatch(error: Error, errorInfo: any) {
    // Display fallback UI
    this.setState({ error: error })
    Sentry.withScope((scope) => {
      scope.setExtras(errorInfo)
      scope.setExtra('url', window.location.href)
      const eventId = Sentry.captureException(error)
      this.setState({ eventId })
    })
  }

  getPageFromError(err: ResponseError) {
    const { response: { status } = {} } = err
    if (status === 401) {
      return '401'
    } else if (status === 403) {
      return '403'
    } else if (status === 404) {
      return '404'
    } else if (status === 504) {
      return '504'
    } else {
      return '500'
    }
  }

  reportError = () => {
    const { eventId, error } = this.state
    const id = eventId || Sentry.captureException(error)
    Sentry.showReportDialog({ eventId: id })
  }

  refreshPage() {
    window.location.reload()
  }

  renderErrorPage = (page: ErrorPage) => {
    const loginUrl = import.meta.env.VITE_PUBLIC_URL.replace('{subdomain}', 'auth/login')

    let emptyStateProps: EmptyStateProps = {
      header: 'Something wrong here',
      description: 'There was a problem on our end. Try refreshing the page. Sometimes it works',
      image: <ServerErrorImage />,
      imageWidth: 170,
      imageHeight: 89,
    }
    switch (page) {
      case '401':
        emptyStateProps = {
          ...emptyStateProps,
          header: 'Forbidden',
          description: 'You are not currently logged in. Please log in to access the app',
          image: <ForbiddenImage />,
          imageWidth: 170,
          imageHeight: 90,
          primaryAction: (
            <Button variant="outlined" color="primary" href={loginUrl}>
              Back to login
            </Button>
          ),
        }
        break

      case '403':
        emptyStateProps = {
          ...emptyStateProps,
          header: 'Forbidden',
          description:
            'Unfortunately, you do not have permission to view this page. Request access from the resource owner or administrator and try again',
          image: <ForbiddenImage />,
          imageWidth: 170,
          imageHeight: 90,
          primaryAction: (
            <Button variant="outlined" color="primary" onClick={this.refreshPage}>
              Refresh Page
            </Button>
          ),
          secondaryAction: (
            <Button variant="outlined" color="primary" href="/projects">
              Back to Projects
            </Button>
          ),
        }
        break
      case '404':
        emptyStateProps = {
          ...emptyStateProps,
          header: 'Not Found',
          description:
            'Sorry, the link you requested doesnʼt exist. It might have been deleted or made private',
          image: <NotFoundImage />,
          imageWidth: 200,
          imageHeight: 90,
          primaryAction: (
            <Button variant="outlined" color="primary" href="/">
              Back to Homepage
            </Button>
          ),
        }
        break
      case '504':
        emptyStateProps = {
          ...emptyStateProps,
          header: 'Server unreachable',
          description:
            'Sorry, the server is temporarily inaccessible. Please try again in 30 seconds',
          image: <ServerErrorImage />,
          imageWidth: 170,
          imageHeight: 89,
          primaryAction: (
            <Button variant="outlined" color="primary" onClick={this.refreshPage}>
              Refresh Page
            </Button>
          ),
        }
        break
      default:
        emptyStateProps = {
          ...emptyStateProps,
          primaryAction: (
            <Button variant="outlined" color="primary" onClick={this.refreshPage}>
              Refresh Page
            </Button>
          ),
          secondaryAction: (
            <Button variant="outlined" color="secondary" onClick={this.reportError}>
              Report feedback
            </Button>
          ),
        }
    }

    return <EmptyState {...emptyStateProps} />
  }

  render() {
    const error = this.props.error || this.state.error
    let errorPage = this.props.errorPage
    if (error) {
      errorPage = this.getPageFromError(error)
    }
    if (errorPage) {
      return this.renderErrorPage(errorPage)
    }
    return this.props.children || null
  }
}
export default ErrorBoundary
