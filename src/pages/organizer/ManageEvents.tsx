import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Calendar, PlusCircle, Clock, Eye, Settings, Users } from 'lucide-react';

export function ManageEvents() {
  const navigate = useNavigate();

  const events: {
    id: string;
    title: string;
    date: string;
    status: 'draft' | 'published' | 'completed';
    ticketsSold: number;
    capacity: number;
  }[] = [];

  const statusBadge = (status: string) => {
    const styles: Record<string, string> = {
      draft: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      published: 'bg-green-100 text-green-700 border-green-200',
      completed: 'bg-gray-100 text-gray-500 border-gray-200',
    };
    return styles[status] || styles.draft;
  };

  return (
    <div className="pt-32 pb-20 container mx-auto px-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold playfair text-brown-deep mb-2">My Events</h1>
          <p className="text-gray-text">Manage and monitor all your events in one place.</p>
        </div>
        <Button
          onClick={() => navigate('/organizer/create-event')}
          className="h-12 px-6 bg-gold-primary hover:bg-gold-dark text-white font-bold shadow-md"
        >
          <PlusCircle className="mr-2 h-5 w-5" />
          Create Event
        </Button>
      </div>

      {events.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
          <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-brown-deep mb-2 playfair">No Events Yet</h3>
          <p className="text-gray-text mb-6 max-w-md mx-auto">
            You haven't created any events yet. Start by creating your first event and sharing it with attendees.
          </p>
          <Button
            onClick={() => navigate('/organizer/create-event')}
            className="bg-gold-primary hover:bg-gold-dark text-white font-bold px-8 h-12"
          >
            <PlusCircle className="mr-2 h-5 w-5" />
            Create Your First Event
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-brown-deep">{event.title}</h3>
                  <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full border ${statusBadge(event.status)}`}>
                    {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {event.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5" />
                    {event.ticketsSold}/{event.capacity} tickets
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="border-gray-200">
                  <Eye className="h-4 w-4 mr-1" />
                  View
                </Button>
                <Button variant="outline" size="sm" className="border-gray-200">
                  <Settings className="h-4 w-4 mr-1" />
                  Manage
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}