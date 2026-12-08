import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import {
  Calendar, Users, BarChart3, PlusCircle, Ticket, TrendingUp, Eye,
  CalendarPlus, Clock, MapPin, DollarSign, CheckCircle, Star,
  ChevronRight, ArrowRight, Download, Share2, Percent, UserPlus,
  Bell, Activity, Gift, Music, Camera, Palette, Briefcase
} from 'lucide-react'

const SAMPLE_METRICS = {
  totalEvents: 6,
  ticketsSold: 342,
  totalRevenue: 187500,
  totalViews: 15280,
  averageRating: 4.6,
  conversionRate: 8.2,
}

const SAMPLE_EVENTS = [
  { id: '1', title: 'Addis Tech Summit 2025', date: 'Aug 15, 2025', venue: 'Millennium Hall, Addis Ababa', time: '9:00 AM - 6:00 PM', status: 'published', ticketsSold: 450, capacity: 500, revenue: 675000, category: 'Tech' },
  { id: '2', title: 'Ethiopian Music Festival', date: 'Sep 22, 2025', venue: 'Bole International Stadium', time: '4:00 PM - 11:00 PM', status: 'published', ticketsSold: 1200, capacity: 2000, revenue: 960000, category: 'Music' },
  { id: '3', title: 'Lalibela Cultural Expo', date: 'Oct 5, 2025', venue: 'Lalibela Cultural Center', time: '10:00 AM - 8:00 PM', status: 'draft', ticketsSold: 0, capacity: 800, revenue: 0, category: 'Culture' },
  { id: '4', title: 'Startup Pitch Night', date: 'Jul 28, 2025', venue: 'iCog Labs, Addis', time: '6:00 PM - 9:00 PM', status: 'published', ticketsSold: 180, capacity: 300, revenue: 54000, category: 'Business' },
  { id: '5', title: 'Art & Design Expo', date: 'Nov 8, 2025', venue: 'Addis Ababa Exhibition Center', time: '10:00 AM - 7:00 PM', status: 'draft', ticketsSold: 0, capacity: 600, revenue: 0, category: 'Arts' },
]

const SAMPLE_RECENT_RSVPS = [
  { id: '1', name: 'Meron Tadesse', email: 'meron@example.com', event: 'Addis Tech Summit', ticketType: 'VIP', amount: 2500, time: '10 min ago', avatar: 'MT' },
  { id: '2', name: 'Henok Ayele', email: 'henok@example.com', event: 'Ethiopian Music Festival', ticketType: 'General', amount: 800, time: '25 min ago', avatar: 'HA' },
  { id: '3', name: 'Betelhem Desta', email: 'betelhem@example.com', event: 'Addis Tech Summit', ticketType: 'Standard', amount: 1500, time: '1 hour ago', avatar: 'BD' },
  { id: '4', name: 'Solomon Gizaw', email: 'solomon@example.com', event: 'Startup Pitch Night', ticketType: 'General', amount: 350, time: '2 hours ago', avatar: 'SG' },
  { id: '5', name: 'Tigist Haile', email: 'tigist@example.com', event: 'Ethiopian Music Festival', ticketType: 'VIP', amount: 2000, time: '3 hours ago', avatar: 'TH' },
]

const SAMPLE_ACTIVITY = [
  { id: '1', type: 'sale', message: 'VIP ticket sold for Addis Tech Summit', time: '5 min ago', icon: Ticket },
  { id: '2', type: 'review', message: 'New 5-star review on Ethiopian Music Festival', time: '30 min ago', icon: Star },
  { id: '3', type: 'view', message: 'Addis Tech Summit reached 500 views today', time: '1 hour ago', icon: Eye },
  { id: '4', type: 'share', message: 'Startup Pitch Night shared 12 times on social media', time: '2 hours ago', icon: Share2 },
  { id: '5', type: 'registration', message: 'New organizer registration: Hanna Wondimu', time: '4 hours ago', icon: UserPlus },
]

export function OrganizerDashboard() {
  const navigate = useNavigate()
  const [events] = useState(SAMPLE_EVENTS)
  const [recentRsvps] = useState(SAMPLE_RECENT_RSVPS)
  const [activity] = useState(SAMPLE_ACTIVITY)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'bg-green-50 text-green-600 border-green-200'
      case 'draft': return 'bg-gray-50 text-gray-500 border-gray-200'
      default: return 'bg-gray-50 text-gray-500 border-gray-200'
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Tech': return <Activity className="h-5 w-5 text-gold-primary" />
      case 'Music': return <Music className="h-5 w-5 text-gold-primary" />
      case 'Culture': return <Palette className="h-5 w-5 text-gold-primary" />
      case 'Business': return <Briefcase className="h-5 w-5 text-gold-primary" />
      case 'Arts': return <Camera className="h-5 w-5 text-gold-primary" />
      default: return <Star className="h-5 w-5 text-gold-primary" />
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold playfair text-brown-deep">Organizer Dashboard</h1>
          <p className="text-gray-500 mt-1">Manage your events, track sales, and grow your audience</p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => navigate('/organizer/events')}
            className="h-11 border-gray-200 text-gray-600"
          >
            <Eye className="mr-2 h-5 w-5" />
            View Events
          </Button>
          <Button
            onClick={() => navigate('/organizer/create-event')}
            className="h-11 bg-gold-primary hover:bg-gold-dark text-white shadow-md"
          >
            <PlusCircle className="mr-2 h-5 w-5" />
            Create Event
          </Button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-gray-100 shadow-sm">
          <CardContent className="p-5 flex items-center gap-3">
            <div className="p-2.5 bg-gold-light rounded-xl shrink-0">
              <Calendar className="h-5 w-5 text-gold-primary" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Total Events</p>
              <p className="text-xl font-bold text-brown-deep">{SAMPLE_METRICS.totalEvents}</p>
              <p className="text-[10px] text-green-600 font-medium mt-0.5">3 active</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-gray-100 shadow-sm">
          <CardContent className="p-5 flex items-center gap-3">
            <div className="p-2.5 bg-blue-50 rounded-xl shrink-0">
              <Ticket className="h-5 w-5 text-blue-500" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Tickets Sold</p>
              <p className="text-xl font-bold text-brown-deep">{SAMPLE_METRICS.ticketsSold.toLocaleString()}</p>
              <p className="text-[10px] text-green-600 font-medium mt-0.5">+28 this week</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-gray-100 shadow-sm">
          <CardContent className="p-5 flex items-center gap-3">
            <div className="p-2.5 bg-green-50 rounded-xl shrink-0">
              <DollarSign className="h-5 w-5 text-green-500" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Revenue</p>
              <p className="text-xl font-bold text-brown-deep">{SAMPLE_METRICS.totalRevenue.toLocaleString()} ETB</p>
              <p className="text-[10px] text-green-600 font-medium mt-0.5"><TrendingUp className="h-3 w-3 inline" /> +15.3%</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-gray-100 shadow-sm">
          <CardContent className="p-5 flex items-center gap-3">
            <div className="p-2.5 bg-purple-50 rounded-xl shrink-0">
              <Eye className="h-5 w-5 text-purple-500" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Total Views</p>
              <p className="text-xl font-bold text-brown-deep">{SAMPLE_METRICS.totalViews.toLocaleString()}</p>
              <p className="text-[10px] text-green-600 font-medium mt-0.5">Avg. {SAMPLE_METRICS.averageRating} rating</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* My Events */}
      <Card className="border-gray-100 shadow-sm">
        <CardHeader className="pb-4 border-b border-gray-50">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold playfair text-brown-deep flex items-center gap-2">
              <Calendar className="h-5 w-5 text-gold-primary" />
              My Events
            </CardTitle>
            <Button variant="ghost" size="sm" className="text-gold-primary text-xs h-8" onClick={() => navigate('/organizer/events')}>
              Manage Events <ChevronRight className="h-3.5 w-3.5 ml-1" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-gray-50">
            {events.map((event) => (
              <div key={event.id} className="p-5 hover:bg-gray-50/30 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="h-12 w-12 rounded-xl bg-gold-light flex items-center justify-center shrink-0">
                      {getCategoryIcon(event.category)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-sm font-semibold text-brown-deep">{event.title}</h3>
                        <Badge className={`text-[10px] border ${getStatusColor(event.status)}`}>
                          {event.status === 'published' ? 'Published' : 'Draft'}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-xs text-gray-500">
                        <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{event.date}</span>
                        <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{event.venue}</span>
                      </div>
                      {/* Progress bar */}
                      <div className="mt-3 flex items-center gap-3">
                        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${
                              event.ticketsSold / event.capacity >= 0.8 ? 'bg-green-500' :
                              event.ticketsSold / event.capacity >= 0.5 ? 'bg-gold-primary' : 'bg-blue-500'
                            }`}
                            style={{ width: `${(event.ticketsSold / event.capacity) * 100}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-medium text-gray-500 shrink-0">
                          {event.ticketsSold}/{event.capacity} sold
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-bold text-gold-primary">{event.revenue.toLocaleString()} ETB</p>
                    <p className="text-[10px] text-gray-400 mt-1">{event.ticketsSold} tickets</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent RSVPs & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent RSVPs */}
        <Card className="border-gray-100 shadow-sm">
          <CardHeader className="pb-4 border-b border-gray-50">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold playfair text-brown-deep flex items-center gap-2">
                <UserPlus className="h-5 w-5 text-gold-primary" />
                Recent RSVPs
              </CardTitle>
              <Badge variant="outline" className="bg-gold-light text-gold-primary border-gold-primary/20 text-xs">
                {recentRsvps.length} new
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-50">
              {recentRsvps.map((rsvp) => (
                <div key={rsvp.id} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9 border border-gray-100">
                      <AvatarFallback className="bg-gold-light text-gold-primary text-xs font-bold">{rsvp.avatar}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-semibold text-brown-deep">{rsvp.name}</p>
                      <p className="text-xs text-gray-500">{rsvp.event} &middot; {rsvp.ticketType}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-gold-primary">{rsvp.amount.toLocaleString()} ETB</p>
                    <p className="text-[10px] text-gray-400">{rsvp.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="border-gray-100 shadow-sm">
          <CardHeader className="pb-4 border-b border-gray-50">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold playfair text-brown-deep flex items-center gap-2">
                <Activity className="h-5 w-5 text-gold-primary" />
                Recent Activity
              </CardTitle>
              <Button variant="ghost" size="sm" className="text-gold-primary text-xs h-8">
                View All <ChevronRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-50">
              {activity.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50/30 transition-colors">
                    <div className="p-2 rounded-lg bg-gold-light shrink-0">
                      <Icon className="h-4 w-4 text-gold-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-700">{item.message}</p>
                    </div>
                    <span className="text-[10px] text-gray-400 shrink-0">{item.time}</span>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions & Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="border-gray-100 shadow-sm lg:col-span-2">
          <CardHeader className="pb-3 border-b border-gray-50">
            <CardTitle className="text-lg font-semibold playfair text-brown-deep flex items-center gap-2">
              <Gift className="h-5 w-5 text-gold-primary" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Button
                onClick={() => navigate('/organizer/create-event')}
                variant="outline"
                className="flex-col h-24 gap-2 border-gold-primary/20 text-gold-primary hover:bg-gold-light"
              >
                <CalendarPlus className="h-6 w-6" />
                <span className="text-xs font-medium">New Event</span>
              </Button>
              <Button
                onClick={() => navigate('/organizer/events')}
                variant="outline"
                className="flex-col h-24 gap-2 border-gray-200 text-gray-600 hover:border-gold-primary/20"
              >
                <Eye className="h-6 w-6" />
                <span className="text-xs font-medium">View Events</span>
              </Button>
              <Button
                variant="outline"
                className="flex-col h-24 gap-2 border-gray-200 text-gray-600 hover:border-gold-primary/20"
              >
                <Download className="h-6 w-6" />
                <span className="text-xs font-medium">Export CSV</span>
              </Button>
              <Button
                variant="outline"
                className="flex-col h-24 gap-2 border-gray-200 text-gray-600 hover:border-gold-primary/20"
              >
                <Share2 className="h-6 w-6" />
                <span className="text-xs font-medium">Share</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-100 shadow-sm">
          <CardHeader className="pb-3 border-b border-gray-50">
            <CardTitle className="text-lg font-semibold playfair text-brown-deep flex items-center gap-2">
              <Percent className="h-5 w-5 text-gold-primary" />
              Performance
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Avg. Rating</span>
              <span className="text-lg font-bold text-brown-deep">{SAMPLE_METRICS.averageRating} <Star className="h-4 w-4 text-amber-400 inline" /></span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Conversion Rate</span>
              <span className="text-lg font-bold text-green-600">{SAMPLE_METRICS.conversionRate}%</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Tickets/Event</span>
              <span className="text-lg font-bold text-brown-deep">{Math.round(SAMPLE_METRICS.ticketsSold / SAMPLE_METRICS.totalEvents)}</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Avg. Revenue/Event</span>
              <span className="text-lg font-bold text-gold-primary">{Math.round(SAMPLE_METRICS.totalRevenue / SAMPLE_METRICS.totalEvents).toLocaleString()} ETB</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}