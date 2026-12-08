import { useState } from 'react';
import { Search, Filter, Calendar, MapPin, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EventCard } from '@/components/ui/EventCard';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const allEvents = [
  {
    id: 1,
    title: 'Imperial Gala Night 2024',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/e9e4c08d-12b3-4f08-a0d1-5def72bc2fcc/event-gala-2-37e7cd8d-1780856796025.webp',
    category: 'Gala',
    location: 'Skylight Hotel, Addis Ababa',
    date: 'Dec 15, 2024',
    price: 1500,
    seats: 45
  },
  {
    id: 2,
    title: 'Ethio-Tech Summit',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/e9e4c08d-12b3-4f08-a0d1-5def72bc2fcc/event-conference-2-83296565-1780856795431.webp',
    category: 'Conference',
    location: 'Science Museum, Addis Ababa',
    date: 'Jan 20, 2025',
    price: 250,
    seats: 120
  },
  {
    id: 3,
    title: 'Unity Music Festival',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/e9e4c08d-12b3-4f08-a0d1-5def72bc2fcc/event-concert-2-a4a2b82f-1780856794672.webp',
    category: 'Music',
    location: 'Meskel Square',
    date: 'Sep 27, 2024',
    price: 500,
    seats: 0
  },
  {
    id: 4,
    title: 'Royal Wedding Expo',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/e9e4c08d-12b3-4f08-a0d1-5def72bc2fcc/event-wedding-2-e1bba877-1780856794226.webp',
    category: 'Wedding',
    location: 'Sheraton Addis',
    date: 'Nov 12, 2024',
    price: 300,
    seats: 80
  },
  {
    id: 5,
    title: 'Contemporary Art Exhibition',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/e9e4c08d-12b3-4f08-a0d1-5def72bc2fcc/event-art-2-be58b235-1780856794978.webp',
    category: 'Art',
    location: 'Modern Art Museum',
    date: 'Oct 05, 2024',
    price: 100,
    seats: 50
  },
  {
    id: 6,
    title: 'Leadership Masterclass',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/e9e4c08d-12b3-4f08-a0d1-5def72bc2fcc/event-workshop-2-388a3e19-1780856798082.webp',
    category: 'Workshop',
    location: 'Hilton Addis',
    date: 'Oct 15, 2024',
    price: 1200,
    seats: 30
  }
];

const categories = ['All', 'Gala', 'Conference', 'Music', 'Wedding', 'Art', 'Workshop'];

export function Events() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Newest First');

  const filteredEvents = allEvents.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         event.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-20 bg-white-off min-h-screen">
      {/* Header */}
      <section className="bg-brown-deep py-16 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold playfair mb-4 text-center">Browse Events</h1>
          <p className="text-white/70 text-center max-w-2xl mx-auto inter mb-8">
            Find and book tickets for the most exclusive events across Ethiopia.
          </p>
          
          <div className="max-w-4xl mx-auto bg-white rounded-xl p-2 flex flex-col md:flex-row items-center gap-2 shadow-2xl">
            <div className="flex-grow flex items-center w-full">
              <div className="pl-4 pr-2 text-gray-400">
                <Search size={20} />
              </div>
              <Input 
                type="text" 
                placeholder="Search by name or location..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border-none focus-visible:ring-0 text-dark-text inter w-full h-12"
              />
            </div>
            <div className="hidden md:block w-[1px] h-8 bg-gray-200" />
            <div className="w-full md:w-auto">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="w-full md:w-auto h-12 px-6 text-dark-text inter flex justify-between gap-4">
                    <span>{selectedCategory}</span>
                    <ChevronDown size={16} className="text-gold-primary" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-white inter">
                  {categories.map(cat => (
                    <DropdownMenuItem 
                      key={cat} 
                      onClick={() => setSelectedCategory(cat)}
                      className="hover:bg-gold-light/20 focus:bg-gold-light/20 cursor-pointer"
                    >
                      {cat}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <Button className="w-full md:w-auto bg-gold-primary hover:bg-gold-dark text-white rounded-lg px-8 h-12 inter">
              Search
            </Button>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
            <p className="text-gray-600 inter">
              Showing <span className="font-bold text-dark-text">{filteredEvents.length}</span> events
            </p>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm font-medium text-gray-600 inter">
                <SlidersHorizontal size={16} />
                <span>Sort by:</span>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="border-gray-200 text-dark-text inter h-10 px-4 flex gap-2">
                    {sortBy}
                    <ChevronDown size={14} />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-white inter">
                  {['Newest First', 'Price: Low to High', 'Price: High to Low', 'Most Popular'].map(option => (
                    <DropdownMenuItem 
                      key={option} 
                      onClick={() => setSortBy(option)}
                      className="hover:bg-gold-light/20 focus:bg-gold-light/20 cursor-pointer"
                    >
                      {option}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event) => (
                <EventCard key={event.id} {...event} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Filter size={32} className="text-gray-300" />
              </div>
              <h3 className="text-2xl font-bold poppins text-dark-text mb-2">No events found</h3>
              <p className="text-gray-500 inter max-w-md mx-auto">
                We couldn't find any events matching your current search or filter criteria. Try adjusting your filters.
              </p>
              <Button 
                variant="link" 
                className="mt-4 text-gold-primary hover:text-gold-dark"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
              >
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}