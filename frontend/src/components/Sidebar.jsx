import React from 'react';
import { MessageSquare, Plus, Trash2, BarChart2, LogOut, User } from 'lucide-react';

export default function Sidebar({ conversations, activeId, onCreate, onSelect, onDelete, setView, logout, user }) {
  return (
    <div className="w-80 bg-darkCard border-r border-slate-800 flex flex-col h-screen p-4 text-slate-300 shrink-0">
      <div className="flex items-center gap-3 mb-8 px-2">
        <div className="w-8 h-8 rounded-lg bg-sky-500 flex items-center justify-center font-bold text-white">N</div>
        <span className="text-xl font-bold bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">NeuroChat AI</span>
      </div>
      <button onClick={onCreate} className="flex items-center justify-center gap-2 w-full py-3 bg-sky-600 hover:bg-sky-500 text-white rounded-xl font-medium transition mb-6 shadow-lg shadow-sky-900/20">
        <Plus size={18} /> New Conversation
      </button>
      <div className="flex-1 overflow-y-auto space-y-2">
        {conversations.map((conv) => (
          <div key={conv.id} onClick={() => { onSelect(conv.id); setView('chat'); }} className={`flex items-center justify-between p-3 rounded-xl cursor-pointer group transition ${activeId === conv.id ? 'bg-slate-800 text-white' : 'hover:bg-slate-800/50'}`}>
            <div className="flex items-center gap-3 truncate">
              <MessageSquare size={16} className="text-sky-400" />
              <span className="truncate text-sm">{conv.title}</span>
            </div>
            <button onClick={(e) => { e.stopPropagation(); onDelete(conv.id); }} className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400">
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-800 pt-4 mt-4 space-y-2">
        <button onClick={() => setView('stats')} className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-slate-800/50 transition text-sm">
          <BarChart2 size={18} className="text-indigo-400" /> Analytics
        </button>
        <div className="flex items-center justify-between p-3 bg-slate-900/50 rounded-xl">
          <div className="flex items-center gap-2 truncate">
            <User size={18} className="text-emerald-400" />
            <span className="text-xs font-medium truncate">{user?.username}</span>
          </div>
          <button onClick={logout} className="p-1 hover:text-red-400"><LogOut size={16} /></button>
        </div>
      </div>
    </div>
  );
}