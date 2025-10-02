import React, { useEffect, useRef, useState } from 'react'
import ChatInput from './ChatInput'

export default function ChatWindow({conversation, onUpdate}){
  const [streaming, setStreaming] = useState(false)
  const [partial, setPartial] = useState('')
  const containerRef = useRef()

  useEffect(()=>{ containerRef.current?.scrollTo(0, containerRef.current.scrollHeight) }, [conversation, partial])

  if(!conversation) return <div className="flex-1 p-6">Select or create a chat.</div>

  const sendMessage = async (text) => {
    const updated = { ...conversation, messages: [...conversation.messages, { role: 'user', content: text }] }
    onUpdate(updated)

    setStreaming(true)
    setPartial('')

    try{
      const resp = await fetch('/api/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updated.messages })
      })

      if(!resp.body) throw new Error('No stream')

      const reader = resp.body.getReader()
      const decoder = new TextDecoder()
      let done = false
      let assistantContent = ''

      while(!done){
        const { value, done: d } = await reader.read()
        done = d
        if(value){
          const chunk = decoder.decode(value)
          assistantContent += chunk
          setPartial(assistantContent)
        }
      }

      const final = { ...updated, messages: [...updated.messages, { role: 'assistant', content: assistantContent }] }
      onUpdate(final)
      setPartial('')

    }catch(err){
      console.error(err)
      const final = { ...updated, messages: [...updated.messages, { role: 'assistant', content: 'Error: ' + String(err) }] }
      onUpdate(final)
    } finally{
      setStreaming(false)
    }
  }

  return (
    <main className="flex-1 flex flex-col bg-gray-50">
      <div ref={containerRef} className="flex-1 overflow-auto p-6">
        {conversation.messages.map((m, i)=> (
          <div key={i} className={`mb-4 ${m.role==='user' ? 'text-right' : 'text-left'}`}>
            <div className="inline-block p-3 rounded-lg bg-white shadow-sm max-w-[70%]">{m.content}</div>
          </div>
        ))}
        {partial && (
          <div className="mb-4 text-left">
            <div className="inline-block p-3 rounded-lg bg-white shadow-sm max-w-[70%]">{partial}</div>
          </div>
        )}
      </div>
      <div className="p-4 border-t bg-white">
        <ChatInput onSend={sendMessage} disabled={streaming} />
      </div>
    </main>
  )
}