import type { ErrorInfo, PropsWithChildren, ReactNode } from 'react'
import { Component } from 'react'

import { UnexpectedErrorPage } from '@/pages/system/UnexpectedErrorPage'

type ErrorBoundaryProps = PropsWithChildren<{
  fallback?: ReactNode
}>

type ErrorBoundaryState = {
  hasError: boolean
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
  }

  public static getDerivedStateFromError() {
    return { hasError: true }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Unhandled app error', error, errorInfo)
  }

  public render() {
    if (this.state.hasError) {
      return this.props.fallback ?? <UnexpectedErrorPage />
    }

    return this.props.children
  }
}
