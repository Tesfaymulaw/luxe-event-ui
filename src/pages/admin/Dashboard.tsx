import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import {
  Calendar, Users, BarChart3, PlusCircle, Bell, Shield, CheckCircle,
  XCircle, AlertTriangle, TrendingUp, DollarSign, Activity, Eye,
  ChevronRight, ArrowRight, Clock, UserCheck, UserX, MessageSquare
} from 'lucide-react'

const SAMPLE_METRICS = {
  totalUsers: 1248,
  activeEvents: 18,
  platformRevenue: 284500,
  systemHealth: 98.5,
  newUsersToday: 23,
  pendingApprovals: 5,
  activeOrganizers: 47,
  totalAttendees: 1023,
}

const SAMPLE_APPROVAL_QUEUE = [
  { id: '1', title: 'Addis Tech Summit 2025', organizer: 'Abebe Kebede', date: 'Aug 15, 2025', attendees: 500, status: 'pending', submittedAt: '2 hours ago' },
  { id: '2', title: 'Ethiopian Music Festival', organizer: 'Sara Wondimu', date: 'Sep 22, 2025', attendees: 2000, status: 'pending', submittedAt: '5 hours ago' },
  { id: '3', title: 'Lalibela Cultural Expo', organizer: 'Meron Tadesse', date: 'Oct 5, 2025', attendees: 800, status: 'pending', submittedAt: '1 day ago' },
  { id: '4', title: 'Startup Pitch Night', organizer: 'Henok Ayele', date: 'Jul 28, 2025', attendees: 300, status: 'pending', submittedAt: '2 days ago' },
  { id: '5', title: 'Art & Design Expo', organizer: 'Betelhem Desta', date: 'Nov 8, 2025', attendees: 600, status: 'pending', submittedAt: '3 days ago' },
]

const SAMPLE_RECENT_USERS = [
  { id: '1', name: 'Abebe Kebede', email: 'abebe@example.com', role: 'Organizer', joined: '2 days ago', status: 'active' },
  { id: '2', name: 'Sara Wondimu', email: 'sara@example.com', role: 'Organizer', joined: '3 days ago', status: 'active' },
  { id: '3', name: 'Meron Tadesse', email: 'meron@example.com', role: 'Attendee', joined: '5 days ago', status: 'active' },
  { id: '4', name: 'Henok Ayele', email: 'henok@example.com', role: 'Organizer', joined: '1 week ago', status: 'active' },
  { id: '5', name: 'Betelhem Desta', email: 'betelhem@example.com', role: 'Attendee', joined: '1 week ago', status: 'active' },
]

const SAMPLE_ALERTS = [
  { id: '1', type: 'warning', message: 'Storage usage at 78% capacity', time: '30 min ago' },
  { id: '2', type: 'info', message: '5 new event approvals pending review', time: '1 hour ago' },
  { id: '3', type: 'success', message: 'System backup completed successfully', time: '3 hours ago' },
  { id: '4', type: 'error', message: 'Payment gateway experienced 2 failed transactions', time: '6 hours ago' },
]

export function AdminDashboard() {
  const navigate = useNavigate()
  const [approvalQueue] = useState(SAMPLE_APPROVAL_QUEUE)
  const [recentUsers] = useState(SAMPLE_RECENT_USERS)
  const [alerts] = useState(SAMPLE_ALERTS)

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning': return <AlertTriangle className="h-4 w-4 text-amber-500" />
      case 'error': return <XCircle className="h-4 w-4 text-red-500" />
      case 'success': return <CheckCircle className="h-4 w-4 text-green-500" />
      default: return <Bell className="h-4 w-4 text-blue-500" />
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold playfair text-brown-deep">Admin Dashboard</h1>
          <p className="text-gray-500 mt-1">Platform overview and system management</p>
        </div>
        <Button
          onClick={() => navigate('/admin/create-event')}
          className="h-11 bg-gold-primary hover:bg-gold-dark text-white shadow-md"
        >
          <PlusCircle className="mr-2 h-5 w-5" />
          Create Event
        </Button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-gray-100 shadow-sm">
          <CardContent className="p-5 flex items-center gap-3">
            <div className="p-2.5 bg-gold-light rounded-xl shrink-0">
              <Users className="h-5 w-5 text-gold-primary" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Total Users</p>
              <p className="text-xl font-bold text-brown-deep">{SAMPLE_METRICS.totalUsers.toLocaleString()}</p>
              <p className="text-[10px] text-green-600 font-medium mt-0.5">+{SAMPLE_METRICS.newUsersToday} today</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-gray-100 shadow-sm">
          <CardContent className="p-5 flex items-center gap-3">
            <div className="p-2.5 bg-blue-50 rounded-xl shrink-0">
              <Calendar className="h-5 w-5 text-blue-500" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Active Events</p>
              <p className="text-xl font-bold text-brown-deep">{SAMPLE_METRICS.activeEvents}</p>
              <p className="text-[10px] text-amber-600 font-medium mt-0.5">{SAMPLE_METRICS.pendingApprovals} pending</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-gray-100 shadow-sm">
          <CardContent className="p-5 flex items-center gap-3">
            <div className="p-2.5 bg-green-50 rounded-xl shrink-0">
              <DollarSign className="h-5 w-5 text-green-500" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Platform Revenue</p>
              <p className="text-xl font-bold text-brown-deep">{SAMPLE_METRICS.platformRevenue.toLocaleString()} ETB</p>
              <p className="text-[10px] text-green-600 font-medium mt-0.5"><TrendingUp className="h-3 w-3 inline" /> +12.5%</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-gray-100 shadow-sm">
          <CardContent className="p-5 flex items-center gap-3">
            <div className="p-2.5 bg-purple-50 rounded-xl shrink-0">
              <Activity className="h-5 w-5 text-purple-500" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">System Health</p>
              <p className="text-xl font-bold text-brown-deep">{SAMPLE_METRICS.systemHealth}%</p>
              <p className="text-[10px] text-green-600 font-medium mt-0.5">All systems normal</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Event Approval Queue & Recent Users */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Approval Queue */}
        <Card className="border-gray-100 shadow-sm">
          <CardHeader className="pb-4 border-b border-gray-50">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold playfair text-brown-deep flex items-center gap-2">
                <Shield className="h-5 w-5 text-amber-500" />
                Event Approval Queue
                <Badge className="ml-1 bg-amber-100 text-amber-700 border-0 text-[10px]">{SAMPLE_APPROVAL_QUEUE.length}</Badge>
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-50">
              {approvalQueue.map((event) => (
                <div key={event.id} className="p-4 hover:bg-gray-50/30 transition-colors">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold text-brown-deep truncate">{event.title}</h3>
                        <Badge variant="outline" className="bg-amber-50 text-amber-600 border-amber-200 text-[10px]">
                          <Clock className="h-3 w-3 mr-1" />
                          Pending
                        </Badge>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-gray-500">
                        <span className="flex items-center gap-1"><UserCheck className="h-3 w-3" />{event.organizer}</span>
                        <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{event.date}</span>
                        <span className="flex items-center gap-1"><Users className="h-3 w-3" />{event.attendees} guests</span>
                      </div>
                      <p className="text-[10px] text-gray-400 mt-1">Submitted {event.submittedAt}</p>
                    </div>
                    <div className="flex gap-1.5 shrink-0">
                      <Button size="sm" className="h-8 w-8 bg-green-50 hover:bg-green-100 text-green-600 p-0">
                        <CheckCircle className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline" className="h-8 w-8 text-red-400 border-red-100 hover:bg-red-50 p-0">
                        <XCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Users */}
        <Card className="border-gray-100 shadow-sm">
          <CardHeader className="pb-4 border-b border-gray-50">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold playfair text-brown-deep flex items-center gap-2">
                <Users className="h-5 w-5 text-gold-primary" />
                Recent Users
              </CardTitle>
              <Button variant="ghost" size="sm" className="text-gold-primary text-xs h-8">
                View All <ChevronRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-50">
              {recentUsers.map((user) => (
                <div key={user.id} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border border-gray-100">
                      <AvatarFallback className="bg-gold-light text-gold-primary text-xs font-bold">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-semibold text-brown-deep">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className={`text-[10px] border-0 ${
                      user.role === 'Organizer' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'
                    }`}>
                      {user.role}
                    </Badge>
                    <p className="text-[10px] text-gray-400 mt-1">{user.joined}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Alerts */}
      <Card className="border-gray-100 shadow-sm">
        <CardHeader className="pb-3 border-b border-gray-50">
          <CardTitle className="text-lg font-semibold playfair text-brown-deep flex items-center gap-2">
            <Bell className="h-5 w-5 text-gold-primary" />
            System Alerts
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-gray-50">
            {alerts.map((alert) => (
              <div key={alert.id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50/30 transition-colors">
                <div className={`p-2 rounded-lg shrink-0 ${
                  alert.type === 'error' ? 'bg-red-50' :
                  alert.type === 'warning' ? 'bg-amber-50' :
                  alert.type === 'success' ? 'bg-green-50' : 'bg-blue-50'
                }`}>
                  {getAlertIcon(alert.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-700">{alert.message}</p>
                </div>
                <span className="text-[10px] text-gray-400 shrink-0">{alert.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats Footer */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-100 p-4 text-center shadow-sm">
          <p className="text-2xl font-bold text-brown-deep">{SAMPLE_METRICS.activeOrganizers}</p>
          <p className="text-xs text-gray-500 mt-1">Active Organizers</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-4 text-center shadow-sm">
          <p className="text-2xl font-bold text-brown-deep">{SAMPLE_METRICS.totalAttendees.toLocaleString()}</p>
          <p className="text-xs text-gray-500 mt-1">Total Attendees</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-4 text-center shadow-sm">
          <p className="text-2xl font-bold text-brown-deep">{SAMPLE_METRICS.pendingApprovals}</p>
          <p className="text-xs text-gray-500 mt-1">Pending Approvals</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-4 text-center shadow-sm">
          <p className="text-2xl font-bold text-green-600">{SAMPLE_METRICS.systemHealth}%</p>
          <p className="text-xs text-gray-500 mt-1">Uptime</p>
        </div>
      </div>
    </div>
  )
}