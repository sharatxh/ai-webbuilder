
import React, { useMemo, useState } from 'react'
import {
  SandpackLayout,
  SandpackPreview,
  SandpackProvider,
} from '@codesandbox/sandpack-react'

import { detectDependencies } from '../utils/sandpackUtils'
import SandpackErrorMonitor from './SandpackErrorMonitor'

const FullPagePreview = ({ files }) => {
  const [showErrorOverlay, setShowErrorOverlay] = useState(true)

  const sandpackFiles = useMemo(() => {
    if (!files) return {}

    const result = {}

    for (const [path, content] of Object.entries(files)) {
      result[path] = {
        code:
          typeof content === 'string'
            ? content
            : content?.content || '',
      }
    }

    return result
  }, [files])

  const dependencies = useMemo(
    () => (files ? detectDependencies(files) : {}),
    [files]
  )

  return (
    <div className="h-full min-h-0 w-full overflow-hidden bg-white">
      <SandpackProvider
        template="react"
        files={sandpackFiles}
        customSetup={{ dependencies }}
        options={{
          externalResources: [
            'https://cdn.tailwindcss.com',
            'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
          ],
          logLevel: 0,
        }}
      >
        <SandpackErrorMonitor
          onErrorChange={setShowErrorOverlay}
        />

        <SandpackLayout
          style={{
            height: '100%',
            minHeight: 0,
            width: '100%',
            border: 'none',
            borderRadius: 0,
            background: 'transparent',
          }}
        >
          <SandpackPreview
            showNavigator={false}
            showRefreshButton={false}
            showOpenInCodeSandbox={false}
            showSandpackErrorOverlay={showErrorOverlay}
            style={{
              height: '100%',
              minHeight: 0,
              width: '100%',
            }}
          />
        </SandpackLayout>
      </SandpackProvider>
    </div>
  )
}

export default FullPagePreview
