import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { BarChart, MessageSquare, Activity, Users } from 'lucide-react';

export default function StatsView() {
  const { API_URL } = useContext(AuthContext);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    axios.get(`${API_URL}/stats`).then(res => setStats(res.data)).catch(() => {});
  }, []);

  if (!stats) return <div className="p-8 text-slate-400">Loading...</div>;

  return (
    <div className="flex-1 p-8 bg-darkBg overflow-y-auto h-screen">
      <h1 className="text-2xl font-bold text-white mb-8 flex items-center gap-3"><BarChart className="text-sky-500" /> Analytics</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-darkCard p-6 rounded-2xl border border-slate-800">
          <span className="text-xs text-slate-400 uppercase">Messages Sent</span>
          <p className="text-3xl font-bold mt-2">{stats.total_messages}</p>
        </div>
        <div className="bg-darkCard p-6 rounded-2xl border border-slate-800">
          <span className="text-xs text-slate-400 uppercase">Active Conversations</span>
          <p className="text-3xl font-bold mt-2">{stats.active_conversations}</p>
        </div>
        <div className="bg-darkCard p-6 rounded-2xl border border-slate-800">
          <span className="text-xs text-slate-400 uppercase">Avg Prompt Size</span>
          <p className="text-3xl font-bold mt-2">{stats.average_message_length} ch</p>
        </div>
      </div>
    </div>
  );
}