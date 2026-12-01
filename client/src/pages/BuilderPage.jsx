
import React, { useEffect, useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { useNavigate, useParams } from 'react-router-dom'
import {
  FolderTreeIcon,
  MessageSquareIcon,
} from 'lucide-react'

import Loading from '../components/Loading'
import BuilderHeader from '../components/BuilderHeader'
import ChatPanel from '../components/ChatPanel'
import FileExplorer from '../components/FileExplorer'
import PreviewPanel from '../components/PreviewPanel'
import AgentProgressDashboard from '../components/AgentProgressDashboard'
import PublishModal from '../components/PublishModal'

import api from '../api/api'
import toast from 'react-hot-toast'
import { exportProjectZip } from '../utils/exportProject'

const BuilderPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [leftTab, setLeftTab] = useState('chat')
  const [publishing, setPublishing] = useState(false)
  const [publishUrl, setPublishUrl] = useState(null)

  const {
    activeProject,
    loadingActiveProject,
    activeFile,
    showCode,
    setActiveFile,
    setShowCode,
    loadProject,
    logout,
    chatLoading,
    handleChat,
  } = useAppContext()

  useEffect(() => {
    if (!id) return
    loadProject(id)
  }, [id, loadProject])

  const handleOpenPreview = () => {
    if (!id) return
    window.open(`/preview/${id}`, '_blank')
  }

  const handlePublish = async () => {
    if (!id) return

    setPublishing(true)

    try {
      await api.post(`/api/projects/${id}/publish`)

      const url = `${window.location.origin}/publish/${id}`

      setPublishUrl(url)
      toast.success('Website published successfully!')
    } catch (err) {
      console.error('Publish failed:', err)
      toast.error(err?.response?.data?.error || 'Publish failed')
    } finally {
      setPublishing(false)
    }
  }

  const handleDownload = () => {
    if (!activeProject) return
    exportProjectZip(activeProject)
  }

  if (loadingActiveProject || !activeProject) {
    return <Loading />
  }

  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-white text-zinc-900">
      <BuilderHeader
        projectName={activeProject.name}
        version={activeProject.version}
        showCode={showCode}
        publishing={publishing}
        onToggleShowCode={() => setShowCode(!showCode)}
        onOpenPreview={handleOpenPreview}
        onPublish={handlePublish}
        onDownload={handleDownload}
        onBack={() => navigate('/')}
        onLogout={logout}
      />

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden md:flex-row">
        {/* Sidebar */}
        <aside className="flex h-[45%] w-full shrink-0 flex-col border-b border-zinc-200 bg-white md:h-full md:w-[320px] md:border-b-0 md:border-r">
          <div className="flex shrink-0 border-b border-zinc-100">
            <button
              type="button"
              onClick={() => setLeftTab('chat')}
              className={`flex flex-1 items-center justify-center gap-2 border-b-2 py-3 text-xs font-medium transition ${
                leftTab === 'chat'
                  ? 'border-indigo-600 text-zinc-900'
                  : 'border-transparent text-zinc-400 hover:text-zinc-700'
              }`}
            >
              <MessageSquareIcon size={14} />
              Chat
            </button>

            <button
              type="button"
              onClick={() => setLeftTab('files')}
              className={`flex flex-1 items-center justify-center gap-2 border-b-2 py-3 text-xs font-medium transition ${
                leftTab === 'files'
                  ? 'border-indigo-600 text-zinc-900'
                  : 'border-transparent text-zinc-400 hover:text-zinc-700'
              }`}
            >
              <FolderTreeIcon size={14} />
              Files
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-hidden">
            {leftTab === 'chat' ? (
              <ChatPanel
                messages={activeProject.messages}
                onSend={handleChat}
                loading={chatLoading}
              />
            ) : (
              <FileExplorer
                files={activeProject.files}
                activeFile={activeFile}
                onFileSelect={(path) => {
                  setActiveFile(path)
                  setShowCode(true)
                }}
              />
            )}
          </div>
        </aside>

        {/* Preview and code area */}
        <main className="min-h-0 min-w-0 flex-1 overflow-hidden">
          {['pending', 'generating', 'failed'].includes(activeProject.status) ? (
            <AgentProgressDashboard project={activeProject} />
          ) : (
            <PreviewPanel
              project={activeProject}
              activeFile={activeFile}
              showCode={showCode}
            />
          )}
        </main>
      </div>

      {publishUrl && (
        <PublishModal
          publishUrl={publishUrl}
          onClose={() => setPublishUrl(null)}
        />
      )}
    </div>
  )
}

export default BuilderPage
