import { useState, useEffect } from 'react';
import { Bell, Plus, Search } from 'lucide-react';
import KanbanBoard from '../components/KanbanBoard';
import { api } from '../services/api';

export default function Dashboard() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    try {
      const data = await api.getTickets();
      setTickets(data);
    } catch (error) {
      console.error('Failed to load tickets:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-primary">FixFlow</h1>
            <div className="flex items-center gap-4">
              <Search className="w-5 h-5 text-gray-400" />
              <Bell className="w-6 h-6 text-gray-600" />
              <button className="bg-primary text-white px-4 py-2 
rounded-lg hover:bg-primary/90 flex items-center gap-2">
                <Plus className="w-5 h-5" />
                New Ticket
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 
mb-2">Maintenance Dashboard</h2>
          <p className="text-gray-600">Manage all maintenance requests</p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 
border-primary"></div>
          </div>
        ) : (
          <KanbanBoard tickets={tickets} onUpdate={loadTickets} />
        )}
      </main>
    </div>
  );
}
