const API_BASE = 'http://localhost:3000';

export const api = {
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
