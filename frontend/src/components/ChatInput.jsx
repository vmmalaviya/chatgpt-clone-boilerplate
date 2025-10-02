import React, { useState } from 'react'

export default function ChatInput({onSend, disabled}){
  const [text, setText] = useState('')
  return (
    <div className="flex gap-2">
      <textarea value={text} onChange={e=>setText(e.target.value)} rows={2} className="flex-1 p-2 border rounded" placeholder="Type your message..." />
      <button className="px-4 py-2 bg-slate-700 text-white rounded" onClick={()=>{ if(!text.trim()) return; onSend(text); setText('') }} disabled={disabled}>Send</button>
    </div>
  )
}