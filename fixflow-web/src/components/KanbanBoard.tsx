import { Clock, User } from 'lucide-react';

interface Ticket {
  id: string;
  ticket_number: string;
  title: string;
  status: string;
  priority: string;
  unit_number: string;
  created_at: string;
}

const columns = [
  { id: 'new', title: 'New', color: 'bg-yellow-500' },
  { id: 'assigned', title: 'Assigned', color: 'bg-blue-500' },
  { id: 'in_progress', title: 'In Progress', color: 'bg-purple-500' },
  { id: 'done', title: 'Done', color: 'bg-green-500' },
];

export default function KanbanBoard({ tickets }: { tickets: Ticket[]; 
onUpdate: () => void }) {
  const getTicketsByStatus = (status: string) =>
    tickets.filter((t: Ticket) => t.status === status);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {columns.map((column) => (
        <div key={column.id} className="bg-gray-100 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-4">
            <div className={`w-3 h-3 rounded-full ${column.color}`} />
            <h3 className="font-semibold 
text-gray-900">{column.title}</h3>
            <span className="ml-auto bg-gray-200 text-gray-700 px-2 py-1 
rounded text-sm">
              {getTicketsByStatus(column.id).length}
            </span>
          </div>
          <div className="space-y-3">
            {getTicketsByStatus(column.id).map((ticket: Ticket) => (
              <div key={ticket.id} className="bg-white rounded-lg p-4 
shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-start justify-between mb-2">
                  <span className="text-xs font-medium 
text-gray-500">#{ticket.ticket_number}</span>
                  {ticket.priority === 'high' && (
                    <span className="text-xs bg-red-100 text-red-700 px-2 
py-1 rounded">High</span>
                  )}
                </div>
                <h4 className="font-medium text-gray-900 
mb-2">{ticket.title}</h4>
                <p className="text-sm text-gray-600 mb-3">Unit 
{ticket.unit_number}</p>
                <div className="flex items-center justify-between text-xs 
text-gray-500">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {new Date(ticket.created_at).toLocaleDateString()}
                  </div>
                  <User className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
