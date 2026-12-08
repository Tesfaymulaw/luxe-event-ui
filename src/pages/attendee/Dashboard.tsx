import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Spinner } from '@/components/ui/spinner';
import { toast } from 'sonner';
import {
  Calendar, Users, Ticket, Star, MapPin, Clock, Heart, Share2,
  ChevronRight, Bookmark, QrCode, DollarSign, CheckCircle, Bell,
  ArrowRight, Gift, Coffee, Music, Camera, Palette, Crown, Plus, Briefcase
} from 'lucide-react';

const SAMPLE_TICKETS = [
  { id: '1', title: 'Addis Tech Summit 2025', date: 'Aug 15, 2025', venue: 'Millennium Hall, Addis Ababa', time: '9:00 AM - 6:00 PM', ticketType: 'VIP', price: 2500, status: 'confirmed', qrCode: 'TKT-ADD-TECH-001' },
  { id: '2', title: 'Ethiopian Music Festival', date: 'Sep 22, 2025', venue: 'Bole International Stadium', time: '4:00 PM - 11:00 PM', ticketType: 'General', price: 800, status: 'confirmed', qrCode: 'TKT-ETH-MUSIC-002' },
  { id: '3', title: 'Lalibela Cultural Expo', date: 'Oct 5, 2025', venue: 'Lalibela Cultural Center', time: '10:00 AM - 8:00 PM', ticketType: 'Standard', price: 1200, status: 'completed', qrCode: 'TKT-LAL-CULT-003' },
];

const SAMPLE_SAVED = [
  { id: '4', title: 'Addis Ababa Marathon 2025', date: 'Jul 20, 2025', venue: 'Meskel Square', category: 'Sports', image: '', price: 500 },
  { id: '5', title: 'Startup Ethiopia Pitch Night', date: 'Jul 10, 2025', venue: 'iCog Labs, Addis', category: 'Business', image: '', price: 350 },
  { id: '6', title: 'Ethiopian Art & Design Expo', date: 'Nov 8, 2025', venue: 'Addis Ababa Exhibition Center', category: 'Arts', image: '', price: 600 },
  { id: '7', title: 'Coffee Lovers Festival', date: 'Dec 3, 2025', venue: 'Yirgalem, Sidama', category: 'Food & Drink', image: '', price: 450 },
];

const SAMPLE_RECOMMENDED = [
  { id: '8', title: 'Photography Masterclass', date: 'Aug 5, 2025', venue: 'Addis Fine Art Gallery', category: 'Workshop', price: 1200 },
  { id: '9', title: 'Ethiopian Jazz Night', date: 'Jul 28, 2025', venue: 'African Jazz Village', category: 'Music', price: 750 },
  { id: '10', title: 'Tech for Good Hackathon', date: 'Sep 12, 2025', venue: 'IceAddis Hub', category: 'Tech', price: 200 },
];

const SAMPLE_STATS = {
  registeredEvents: 5,
  upcomingEvents: 2,
  totalSpent: 4500,
  savedEvents: 4,
  memberSince: 'Jan 2024',
  badges: ['Early Adopter', 'Tech Enthusiast', 'Top Attendee'],
};

export function AttendeeDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats] = useState(SAMPLE_STATS);
  const [tickets] = useState(SAMPLE_TICKETS);
  const [saved] = useState(SAMPLE_SAVED);
  const [recommended] = useState(SAMPLE_RECOMMENDED);
  const [selectedTicket, setSelectedTicket] = useState<typeof SAMPLE_TICKETS[0] | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-4">
          <Spinner className="size-10 text-gold-primary" />
          <p className="text-sm text-gray-500 animate-pulse">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold playfair text-brown-deep">My Dashboard</h1>
          <p className="text-gray-text mt-1">Track your events, tickets, and discover new experiences</p>
        </div>
        <Button onClick={() => navigate('/events')} className="h-11 bg-gold-primary hover:bg-gold-dark text-white shadow-md">
          <Calendar className="mr-2 h-5 w-5" />
          Browse Events
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-gray-100 shadow-sm">
          <CardContent className="p-5 flex items-center gap-3">
            <div className="p-2.5 bg-gold-light rounded-xl shrink-0">
              <Ticket className="h-5 w-5 text-gold-primary" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Registered</p>
              <p className="text-xl font-bold text-brown-deep">{stats.registeredEvents}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-gray-100 shadow-sm">
          <CardContent className="p-5 flex items-center gap-3">
            <div className="p-2.5 bg-blue-50 rounded-xl shrink-0">
              <Calendar className="h-5 w-5 text-blue-500" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Upcoming</p>
              <p className="text-xl font-bold text-brown-deep">{stats.upcomingEvents}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-gray-100 shadow-sm">
          <CardContent className="p-5 flex items-center gap-3">
            <div className="p-2.5 bg-green-50 rounded-xl shrink-0">
              <DollarSign className="h-5 w-5 text-green-500" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Total Spent</p>
              <p className="text-xl font-bold text-brown-deep">{stats.totalSpent} ETB</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-gray-100 shadow-sm">
          <CardContent className="p-5 flex items-center gap-3">
            <div className="p-2.5 bg-purple-50 rounded-xl shrink-0">
              <Bookmark className="h-5 w-5 text-purple-500" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Saved</p>
              <p className="text-xl font-bold text-brown-deep">{stats.savedEvents}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* My Tickets */}
      <Card className="border-gray-100 shadow-sm">
        <CardHeader className="pb-4 border-b border-gray-50">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold playfair text-brown-deep flex items-center gap-2">
              <Ticket className="h-5 w-5 text-gold-primary" />
              My Tickets
            </CardTitle>
            <Badge variant="outline" className="bg-gold-light text-gold-primary border-gold-primary/20 text-xs">
              {tickets.length} total
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-gray-50">
            {tickets.map((ticket) => (
              <div key={ticket.id} className="p-6 hover:bg-gray-50/30 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className={`h-14 w-14 rounded-xl flex items-center justify-center shrink-0 ${
                      ticket.status === 'confirmed' ? 'bg-green-50' : 'bg-gray-50'
                    }`}>
                      {ticket.status === 'confirmed'
                        ? <CheckCircle className="h-7 w-7 text-green-500" />
                        : <Clock className="h-7 w-7 text-gray-400" />
                      }
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-brown-deep">{ticket.title}</h3>
                        <Badge className={`text-[10px] ${
                          ticket.ticketType === 'VIP'
                            ? 'bg-gold-primary text-white'
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {ticket.ticketType}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {ticket.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {ticket.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {ticket.venue}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 mt-3">
                        <span className="text-sm font-bold text-gold-primary">{ticket.price.toLocaleString()} ETB</span>
                        {ticket.status === 'confirmed' && (
                          <Badge className="bg-green-50 text-green-700 border-green-200 text-[10px]">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Confirmed
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 shrink-0">
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-9 border-gold-primary/20 text-gold-primary hover:bg-gold-light"
                      onClick={() => setSelectedTicket(ticket)}
                    >
                      <QrCode className="h-4 w-4 mr-1.5" />
                      View QR
                    </Button>
                    {ticket.status === 'completed' && (
                      <Button size="sm" variant="ghost" className="h-9 text-gray-500 text-xs">
                        <Star className="h-4 w-4 mr-1.5" />
                        Review
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Saved Events & Recommended */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Saved Events */}
        <Card className="border-gray-100 shadow-sm">
          <CardHeader className="pb-3 border-b border-gray-50">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold playfair text-brown-deep flex items-center gap-2">
                <Heart className="h-5 w-5 text-red-400" />
                Saved Events
              </CardTitle>
              <Button variant="ghost" size="sm" className="text-gold-primary text-xs h-8">
                View All <ChevronRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-50">
              {saved.slice(0, 3).map((event) => (
                <div key={event.id} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-gold-light flex items-center justify-center shrink-0">
                      {getCategoryIcon(event.category)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-brown-deep">{event.title}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{event.date} &middot; {event.venue}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-gold-primary">{event.price} ETB</span>
                    <Button size="sm" className="h-8 bg-gold-primary hover:bg-gold-dark text-white text-xs px-3">
                      Book
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recommended */}
        <Card className="border-gray-100 shadow-sm">
          <CardHeader className="pb-3 border-b border-gray-50">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold playfair text-brown-deep flex items-center gap-2">
                <Star className="h-5 w-5 text-amber-400" />
                Recommended For You
              </CardTitle>
              <Button variant="ghost" size="sm" className="text-gold-primary text-xs h-8">
                Explore <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-50">
              {recommended.map((event) => {
                const categoryIcons: Record<string, any> = {
                  Workshop: <Camera className="h-5 w-5 text-gold-primary" />,
                  Music: <Music className="h-5 w-5 text-gold-primary" />,
                  Tech: <Users className="h-5 w-5 text-gold-primary" />,
                };
                return (
                  <div key={event.id} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50/30 transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-gold-light flex items-center justify-center shrink-0">
                        {categoryIcons[event.category] || <Star className="h-5 w-5 text-gold-primary" />}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-brown-deep">{event.title}</p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {event.date} &middot; <Badge className="bg-gray-100 text-gray-600 text-[10px] border-0">{event.category}</Badge>
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-gold-primary">{event.price} ETB</p>
                      <Button variant="ghost" size="sm" className="h-7 text-gold-primary text-xs p-0">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Badges */}
      <Card className="border-gray-100 shadow-sm">
        <CardHeader className="pb-3 border-b border-gray-50">
          <CardTitle className="text-lg font-semibold playfair text-brown-deep flex items-center gap-2">
            <Gift className="h-5 w-5 text-gold-primary" />
            Your Badges
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="flex flex-wrap gap-3">
            {stats.badges.map((badge, i) => (
              <div key={i} className="flex items-center gap-2 px-4 py-2.5 bg-gold-light rounded-full border border-gold-primary/20">
                <Crown className="h-4 w-4 text-gold-primary" />
                <span className="text-sm font-medium text-gold-primary">{badge}</span>
              </div>
            ))}
            <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 rounded-full border border-dashed border-gray-200 text-gray-400 cursor-pointer hover:border-gold-primary/30 hover:text-gold-primary transition-colors">
              <Plus className="h-4 w-4" />
              <span className="text-sm font-medium">Unlock more</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* QR Code Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setSelectedTicket(null)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-8 text-center" onClick={(e) => e.stopPropagation()}>
            <div className="mb-6">
              <div className="h-20 w-20 mx-auto bg-gold-light rounded-full flex items-center justify-center mb-4">
                <QrCode className="h-10 w-10 text-gold-primary" />
              </div>
              <h3 className="text-xl font-bold playfair text-brown-deep mb-1">{selectedTicket.title}</h3>
              <p className="text-sm text-gray-500">{selectedTicket.date}</p>
            </div>

            <div className="bg-white p-4 rounded-xl border-2 border-dashed border-gold-primary/30 mb-6">
              <div className="aspect-square max-w-[200px] mx-auto bg-gradient-to-br from-gold-primary/10 to-amber-50 rounded-lg flex items-center justify-center mb-4">
                <QrCode className="h-32 w-32 text-brown-deep" />
              </div>
              <p className="text-xs font-mono text-gray-500 tracking-wider">{selectedTicket.qrCode}</p>
            </div>

            <div className="flex items-center justify-between text-sm mb-6 px-2">
              <div>
                <p className="text-gray-500">Type</p>
                <p className="font-semibold text-brown-deep">{selectedTicket.ticketType}</p>
              </div>
              <div className="h-10 w-px bg-gray-200" />
              <div>
                <p className="text-gray-500">Amount</p>
                <p className="font-semibold text-gold-primary">{selectedTicket.price} ETB</p>
              </div>
              <div className="h-10 w-px bg-gray-200" />
              <div>
                <p className="text-gray-500">Status</p>
                <p className="font-semibold text-green-600">Active</p>
              </div>
            </div>

            <Button onClick={() => setSelectedTicket(null)} className="w-full h-12 bg-gold-primary hover:bg-gold-dark text-white font-semibold">
              Close
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

// Category icon helper
function getCategoryIcon(category: string) {
  switch (category) {
    case 'Sports': return <Users className="h-5 w-5 text-gold-primary" />;
    case 'Business': return <Briefcase className="h-5 w-5 text-gold-primary" />;
    case 'Arts': return <Palette className="h-5 w-5 text-gold-primary" />;
    case 'Food & Drink': return <Coffee className="h-5 w-5 text-gold-primary" />;
    default: return <Star className="h-5 w-5 text-gold-primary" />;
  }
}