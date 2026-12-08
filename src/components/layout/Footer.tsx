import { Link } from 'react-router-dom';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brown-deep text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="text-2xl font-bold playfair">
              Natna<span className="text-gold-primary">Event</span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed max-w-xs inter">
              Ethiopia's premier event management platform. Discover and book extraordinary experiences across the country.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold-primary hover:border-gold-primary transition-all">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold-primary hover:border-gold-primary transition-all">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold-primary hover:border-gold-primary transition-all">
                <i className="bi bi-twitter-x"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold playfair mb-6 text-gold-light">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-white/70 hover:text-gold-primary text-sm transition-colors">Home</Link></li>
              <li><Link to="/events" className="text-white/70 hover:text-gold-primary text-sm transition-colors">Browse Events</Link></li>
              <li><Link to="/about" className="text-white/70 hover:text-gold-primary text-sm transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-white/70 hover:text-gold-primary text-sm transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="text-lg font-semibold playfair mb-6 text-gold-light">Account</h4>
            <ul className="space-y-3">
              <li><Link to="/auth" className="text-white/70 hover:text-gold-primary text-sm transition-colors">Login</Link></li>
              <li><Link to="/auth" className="text-white/70 hover:text-gold-primary text-sm transition-colors">Create Account</Link></li>
              <li><Link to="/attendee/dashboard" className="text-white/70 hover:text-gold-primary text-sm transition-colors">Attendee Dashboard</Link></li>
              <li><Link to="/admin/dashboard" className="text-white/70 hover:text-gold-primary text-sm transition-colors">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold playfair mb-6 text-gold-light">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <i className="bi bi-geo-alt text-gold-primary mt-1"></i>
                <span className="text-white/70 text-sm">Addis Ababa, Ethiopia<br />Bole, Sub-city</span>
              </li>
              <li className="flex items-center gap-3">
                <i className="bi bi-telephone text-gold-primary"></i>
                <span className="text-white/70 text-sm">+251 911 223 344</span>
              </li>
              <li className="flex items-center gap-3">
                <i className="bi bi-envelope text-gold-primary"></i>
                <span className="text-white/70 text-sm">info@natnaevent.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-xs">
            &copy; {currentYear} Natna Event Management. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/50 hover:text-white text-xs">Privacy Policy</a>
            <a href="#" className="text-white/50 hover:text-white text-xs">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
