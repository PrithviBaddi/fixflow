const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const api = {
  async getTickets() {
    const response = await fetch(`${API_BASE}/api/tickets`);
    if (!response.ok) throw new Error('Failed to fetch tickets');
    return response.json();
  },

  async createTicket(data: any) {
    const response = await fetch(`${API_BASE}/api/tickets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create ticket');
    return response.json();
  },
};
