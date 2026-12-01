
import React, { useEffect } from 'react'
import { useSandpack } from '@codesandbox/sandpack-react'

const SandpackErrorMonitor = ({ onErrorChange }) => {
  const { sandpack } = useSandpack()
  const { error } = sandpack

  useEffect(() => {
    if (!onErrorChange) return

    if (error) {
      const message = error.message || ''

      const isNetworkError = [
        'Failed to fetch',
        'col.csbops.io',
        'ERR_CONNECTION_TIMED_OUT',
        'net::ERR',
      ].some((text) => message.includes(text))

      if (isNetworkError) {
        onErrorChange(false)
        return
      }
    }

    onErrorChange(true)
  }, [error, onErrorChange])

  return null
}

export default SandpackErrorMonitor
