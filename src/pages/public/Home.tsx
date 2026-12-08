import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EventCard } from '@/components/ui/EventCard';

const heroImages = [
  'https://storage.googleapis.com/dala-prod-public-storage/generated-images/e9e4c08d-12b3-4f08-a0d1-5def72bc2fcc/hero-gala-f9e3b40f-1780753153446.webp',
  'https://storage.googleapis.com/dala-prod-public-storage/generated-images/e9e4c08d-12b3-4f08-a0d1-5def72bc2fcc/hero-conference-76dd70c3-1780753153592.webp',
  'https://storage.googleapis.com/dala-prod-public-storage/generated-images/e9e4c08d-12b3-4f08-a0d1-5def72bc2fcc/hero-music-festival-af65a23f-1780753154526.webp',
  'https://storage.googleapis.com/dala-prod-public-storage/generated-images/e9e4c08d-12b3-4f08-a0d1-5def72bc2fcc/hero-art-gallery-def3b59a-1780753154475.webp',
  'https://storage.googleapis.com/dala-prod-public-storage/generated-images/e9e4c08d-12b3-4f08-a0d1-5def72bc2fcc/hero-wedding-a7e3acd8-1780753153767.webp'
];

const featuredEvents = [
  {
    id: 1,
    title: 'Imperial Gala Night 2024',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/e9e4c08d-12b3-4f08-a0d1-5def72bc2fcc/hero-gala-f9e3b40f-1780753153446.webp',
    category: 'Music',
    location: 'Skylight Hotel, Addis Ababa',
    date: 'Dec 15, 2024 • 7:00 PM',
    price: 1500,
    seats: 45
  },
  {
    id: 2,
    title: 'Ethio-Tech Summit',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/e9e4c08d-12b3-4f08-a0d1-5def72bc2fcc/hero-conference-76dd70c3-1780753153592.webp',
    category: 'Conference',
    location: 'Science Museum, Addis Ababa',
    date: 'Jan 20, 2025 • 9:00 AM',
    price: 250,
    seats: 120
  },
  {
    id: 3,
    title: 'Meskel Festival Concert',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/e9e4c08d-12b3-4f08-a0d1-5def72bc2fcc/hero-music-festival-af65a23f-1780753154526.webp',
    category: 'Music',
    location: 'Meskel Square',
    date: 'Sep 27, 2024 • 6:00 PM',
    price: 500,
    seats: 0
  }
];

export function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section 
        className="relative h-screen w-full flex items-center justify-center overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-brown-overlay z-10" />
            <img 
              src={heroImages[currentSlide]} 
              alt="Hero" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Hero Content */}
        <div className="relative z-20 container mx-auto px-4 pt-32 md:pt-0 text-center text-white">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="inline-flex items-center gap-2 bg-gold-light/20 backdrop-blur-sm border border-gold-light/30 px-4 py-2 rounded-full mb-6"
          >
            <span className="text-gold-light text-sm font-medium">✨ Ethiopia's Premier Event Platform</span>
          </motion.div>
          
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-2xl md:text-5xl lg:text-7xl font-bold playfair mb-6 leading-tight"
          >
            Discover, Book Events<br className="md:hidden" />
            <span className="hidden md:inline"> </span>and<br className="md:hidden" />
            <span className="hidden md:inline"> </span>Make an Appointment
          </motion.h1>

          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 inter"
          >
            From concerts to conferences — experience the exceptional with our handpicked collection of events.
          </motion.p>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="max-w-2xl mx-auto bg-white rounded-full p-2 flex items-center shadow-2xl mb-12"
          >
            <div className="pl-4 pr-2 text-gray-400">
              <Search size={20} />
            </div>
            <input 
              type="text" 
              placeholder="Search events..." 
              className="flex-grow bg-transparent border-none outline-none text-dark-text inter"
            />
            <Button className="hidden md:flex items-center justify-center bg-gold-primary hover:bg-gold-dark text-white rounded-full h-12 px-8">
              Search
            </Button>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button size="lg" onClick={() => navigate('/events')} className="bg-gold-primary hover:bg-gold-dark text-white text-lg px-8 h-14 rounded-md">
              Browse Events
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/auth?mode=signup')} className="border-white text-gold-primary hover:bg-white hover:text-dark-text text-lg px-8 h-14 rounded-md">
              Create Account
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="mt-16 pt-8 border-t border-white/20 flex justify-center gap-12 md:gap-24"
          >
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-bold text-gold-primary">500+</p>
              <p className="text-sm text-white/60 inter uppercase tracking-wider">Events</p>
            </div>
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-bold text-gold-primary">10K+</p>
              <p className="text-sm text-white/60 inter uppercase tracking-wider">Attendees</p>
            </div>
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-bold text-gold-primary">50+</p>
              <p className="text-sm text-white/60 inter uppercase tracking-wider">Organizers</p>
            </div>
          </motion.div>
        </div>

        {/* Slider Controls */}
        <button 
          onClick={prevSlide}
          className="absolute left-6 z-30 w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-gold-primary hover:border-gold-primary transition-all hidden md:flex"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-6 z-30 w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-gold-primary hover:border-gold-primary transition-all hidden md:flex"
        >
          <ChevronRight size={24} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-3">
          {heroImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentSlide === i ? 'bg-gold-primary w-8' : 'bg-white/40'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-24 bg-white-off">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-gold-primary text-sm font-bold uppercase tracking-widest mb-2 inter">Upcoming Highlights</h2>
            <h3 className="text-4xl md:text-5xl font-bold playfair text-dark-text mb-4">Featured Events</h3>
            <div className="w-24 h-1 bg-gold-primary mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} {...event} />
            ))}
          </div>

          <div className="text-center mt-16">
            <Button variant="outline" className="border-gold-primary text-gold-primary hover:bg-gold-primary hover:text-white px-10 py-6 h-auto text-lg rounded-md">
              View All Events
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
