import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { PublicLayout } from './components/layout/PublicLayout';
import { AdminLayout } from './components/layout/AdminLayout';
import { AttendeeLayout } from './components/layout/AttendeeLayout';
import { OrganizerLayout } from './components/layout/OrganizerLayout';
import { Home } from './pages/public/Home';
import { Events } from './pages/public/Events';
import { About } from './pages/public/About';
import { Contact } from './pages/public/Contact';
import { Auth } from './pages/public/Auth';
import { AttendeeDashboard } from './pages/attendee/Dashboard';
import { CreateEvent } from './pages/admin/CreateEvent';
import { AdminDashboard } from './pages/admin/Dashboard';
import { OrganizerDashboard } from './pages/organizer/Dashboard';
import { ManageEvents } from './pages/organizer/ManageEvents';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { Toaster } from 'sonner';

function App() {
  return (
    <Router>
      <Toaster position="top-center" richColors />
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/auth" element={<Auth />} />
        </Route>

        {/* Role Routes */}
        <Route element={<ProtectedRoute requiredRole="admin" />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin/create-event" element={<CreateEvent />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute requiredRole="attendee" />}>
          <Route element={<AttendeeLayout />}>
            <Route path="/attendee/dashboard" element={<AttendeeDashboard />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute requiredRole="organizer" />}>
          <Route element={<OrganizerLayout />}>
            <Route path="/organizer/dashboard" element={<OrganizerDashboard />} />
            <Route path="/organizer/events" element={<ManageEvents />} />
            <Route path="/organizer/create-event" element={<CreateEvent />} />
          </Route>
        </Route>

        {/* Redirects */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;