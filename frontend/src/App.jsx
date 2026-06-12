import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import StatsView from './components/StatsView';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { Toaster } from 'react-hot-toast';

export default function App() {
  const { user, token, login, register, logout, loading, API_URL } = useContext(AuthContext);
  const [conversations, setConversations] = useState([]);
  const [activeConvId, setActiveConvId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [chatLoading, setChatLoading] = useState(false);
  const [view, setView] = useState('chat');
  const [isRegisterForm, setIsRegisterForm] = useState(false);

  const { register: formRegister, handleSubmit, reset } = useForm();

  useEffect(() => {
    if (token) {
      axios.get(`${API_URL}/conversations`).then(res => {
        setConversations(res.data);
        if (res.data.length > 0) setActiveConvId(res.data[0].id);
      });
    }
  }, [token]);

  useEffect(() => {
    if (activeConvId) {
      axios.get(`${API_URL}/history/${activeConvId}`).then(res => setMessages(res.data));
    } else { setMessages([]); }
  }, [activeConvId]);

  const handleCreateConversation = async () => {
    const res = await axios.post(`${API_URL}/conversations`, { title: "New Chat Session" });
    setConversations([res.data, ...conversations]);
    setActiveConvId(res.data.id);
  };

  const handleDeleteConversation = async (id) => {
    await axios.delete(`${API_URL}/conversations/${id}`);
    setConversations(conversations.filter(c => c.id !== id));
    if (activeConvId === id) setActiveConvId(null);
  };

  const handleSendMessage = async (text) => {
    setChatLoading(true);
    try {
      const res = await axios.post(`${API_URL}/chat`, { conversation_id: activeConvId, message: text });
      setMessages([...messages, res.data]);
    } catch {} finally { setChatLoading(false); }
  };

  if (!token) {
    return (
      <div className="h-screen flex items-center justify-center bg-darkBg px-4">
        <Toaster />
        <div className="bg-darkCard border border-slate-800 p-8 rounded-2xl w-full max-w-md shadow-2xl">
          <h2 className="text-2xl font-bold text-center text-white mb-6">NeuroChat AI</h2>
          <form onSubmit={handleSubmit((d) => isRegisterForm ? register(d.username, d.email, d.password) : login(d.username, d.password))} className="space-y-4 text-slate-800">
            <input {...formRegister("username")} placeholder="Username" className="w-full rounded-xl p-3 text-sm" required />
            {isRegisterForm && <input type="email" {...formRegister("email")} placeholder="Email" className="w-full rounded-xl p-3 text-sm" required />}
            <input type="password" {...formRegister("password")} placeholder="Password" className="w-full rounded-xl p-3 text-sm" required />
            <button type="submit" className="w-full bg-sky-600 text-white rounded-xl py-3 font-semibold hover:bg-sky-500 transition">{isRegisterForm ? "Sign Up" : "Sign In"}</button>
          </form>
          <p onClick={() => setIsRegisterForm(!isRegisterForm)} className="text-xs text-center text-sky-400 mt-4 cursor-pointer">{isRegisterForm ? "Login instead" : "Create account"}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-darkBg">
      <Toaster />
      <Sidebar conversations={conversations} activeId={activeConvId} onCreate={handleCreateConversation} onSelect={setActiveConvId} onDelete={handleDeleteConversation} setView={setView} logout={logout} user={user} />
      {view === 'chat' ? <ChatArea messages={messages} onSendMessage={handleSendMessage} loading={chatLoading} /> : <StatsView />}
    </div>
  );
}