import React from 'react'

export default function Sidebar({conversations, onNew, onSelect}){
  return (
    <aside className="w-64 border-r p-4 flex flex-col gap-4 bg-white">
      <button className="py-2 px-3 rounded bg-slate-700 text-white" onClick={onNew}>+ New chat</button>
      <div className="flex-1 overflow-auto">
        {conversations.map(c => (
          <div key={c.id} className="p-2 cursor-pointer hover:bg-slate-100" onClick={()=>onSelect(c.id)}>
            {c.title}
          </div>
        ))}
      </div>
    </aside>
  )
}