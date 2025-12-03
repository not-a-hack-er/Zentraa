// Global error handling utilities

export class AppError extends Error {
  constructor(message, code, details = null) {
    super(message)
    this.name = 'AppError'
    this.code = code
    this.details = details
    this.timestamp = new Date().toISOString()
  }
}

export const errorHandler = {
  // Handle API errors
  handleApiError: (error) => {
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response
      
      switch (status) {
        case 400:
          return new AppError(
            data.message || 'Bad request',
            'VALIDATION_ERROR',
            data.errors
          )
        case 401:
          return new AppError(
            'Please log in to continue',
            'UNAUTHORIZED'
          )
        case 403:
          return new AppError(
            'You do not have permission to perform this action',
            'FORBIDDEN'
          )
        case 404:
          return new AppError(
            'The requested resource was not found',
            'NOT_FOUND'
          )
        case 422:
          return new AppError(
            data.message || 'Validation failed',
            'VALIDATION_ERROR',
            data.errors
          )
        case 429:
          return new AppError(
            'Too many requests. Please try again later.',
            'RATE_LIMIT_EXCEEDED'
          )
        case 500:
          return new AppError(
            'Server error. Please try again later.',
            'SERVER_ERROR'
          )
        default:
          return new AppError(
            data.message || 'An unexpected error occurred',
            'UNKNOWN_ERROR'
          )
      }
    } else if (error.request) {
      // Request was made but no response received
      return new AppError(
        'Network error. Please check your connection.',
        'NETWORK_ERROR'
      )
    } else {
      // Something else happened
      return new AppError(
        error.message || 'An unexpected error occurred',
        'UNKNOWN_ERROR'
      )
    }
  },

  // Handle form validation errors
  handleValidationError: (errors) => {
    return new AppError(
      'Please check your input',
      'VALIDATION_ERROR',
      errors
    )
  },

  // Log error for monitoring
  logError: (error, context = {}) => {
    const errorInfo = {
      error: {
        name: error.name,
        message: error.message,
        stack: error.stack,
        code: error.code,
        details: error.details
      },
      context,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href
    }

    // In development, log to console
    if (import.meta.env.DEV) {
      console.error('Application Error:', errorInfo)
    }

    // In production, send to error reporting service
    if (import.meta.env.PROD) {
      // TODO: Integrate with error reporting service (Sentry, etc.)
      console.error('Production Error:', errorInfo)
    }
  },

  // Show user-friendly error message
  showError: (error, options = {}) => {
    const {
      fallbackMessage = 'An unexpected error occurred',
      showToast = true
    } = options

    const message = error instanceof AppError 
      ? error.message 
      : fallbackMessage

    if (showToast) {
      // TODO: Integrate with toast notification system
      console.error('Error Toast:', message)
    }

    return message
  }
}

// Error boundary utilities for React components
export const withErrorBoundary = (Component, FallbackComponent) => {
  return class ErrorBoundary extends React.Component {
    constructor(props) {
      super(props)
      this.state = { hasError: false, error: null }
    }

    static getDerivedStateFromError(error) {
      return { hasError: true, error }
    }

    componentDidCatch(error, errorInfo) {
      errorHandler.logError(error, { componentStack: errorInfo.componentStack })
    }

    render() {
      if (this.state.hasError) {
        return FallbackComponent ? 
          <FallbackComponent error={this.state.error} /> :
          <div className="p-4 bg-red-500/10 border border-red-500 rounded-lg">
            <h3 className="text-red-500 font-semibold">Something went wrong</h3>
            <p className="text-red-400 text-sm mt-1">
              {this.state.error?.message || 'An unexpected error occurred'}
            </p>
          </div>
      }

      return <Component {...this.props} />
    }
  }
}