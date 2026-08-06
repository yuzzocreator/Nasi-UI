'use client'

import { Component, type ErrorInfo, type ReactNode } from 'react'

type Props = { children: ReactNode; onError?: (message: string) => void }
type State = { hasError: boolean; message: string }

export class PreviewErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    this.props.onError?.(error.message || info.componentStack || 'Preview error')
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="border-destructive/30 bg-destructive/5 text-destructive rounded-xl border p-4 text-sm">
          <p className="font-medium">Preview error</p>
          <pre className="mt-2 overflow-x-auto font-mono text-xs whitespace-pre-wrap opacity-90">
            {this.state.message}
          </pre>
        </div>
      )
    }

    return this.props.children
  }
}
