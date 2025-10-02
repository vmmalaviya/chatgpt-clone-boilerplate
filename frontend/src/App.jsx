import React, { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import ChatWindow from './components/ChatWindow'

export default function App(){
  const [conversations, setConversations] = useState(() => [])
  const [activeId, setActiveId] = useState(null)

  useEffect(() => {}, [])

  const createNew = () => {
    const id = Date.now().toString()
    const newConv = { id, title: 'New chat', messages: [] }
    setConversations(prev => [newConv, ...prev])
    setActiveId(id)
  }

  const updateConversation = (updated) => {
    setConversations(prev => prev.map(c => c.id === updated.id ? updated : c))
  }

  return (
    <div className="h-screen flex">
      <Sidebar
        conversations={conversations}
        onNew={createNew}
        onSelect={(id)=>setActiveId(id)}
      />
      <ChatWindow
        conversation={conversations.find(c=>c.id===activeId)}
        onUpdate={updateConversation}
      />
    </div>
  )
}