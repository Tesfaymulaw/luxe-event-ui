import { Calendar, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EventCardProps {
  title: string;
  image: string;
  category: string;
  location: string;
  date: string;
  price: number;
  seats: number;
}

export function EventCard({ title, image, category, location, date, price, seats }: EventCardProps) {
  const isSoldOut = seats === 0;

  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-gray-100">
      <div className="relative h-[220px] overflow-hidden">
        <div className="absolute inset-0 bg-brown-overlay z-10 group-hover:bg-brown-overlay/40 transition-colors duration-300" />
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Tags */}
        <div className="absolute top-4 left-4 z-20">
          <span className="bg-gold-primary text-white text-[12px] font-bold px-3 py-1 rounded-full uppercase tracking-wider inter">
            {category}
          </span>
        </div>
        
        <div className="absolute top-4 right-4 z-20">
          <span className={`${isSoldOut ? 'bg-danger-red' : 'bg-success-green'} text-white text-[12px] font-bold px-3 py-1 rounded-full inter`}>
            {isSoldOut ? 'Sold Out' : `${seats} seats left`}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h4 className="text-xl font-bold poppins text-dark-text mb-3 line-clamp-1 group-hover:text-gold-primary transition-colors">
          {title}
        </h4>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-gray-text text-sm inter">
            <MapPin size={16} className="text-gold-primary" />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-text text-sm inter">
            <Calendar size={16} className="text-gold-primary" />
            <span>{date}</span>
          </div>
        </div>

        <div className="h-[1px] bg-gray-100 w-full mb-4" />

        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-gold-primary inter">Birr {price}</span>
          </div>
          <Button 
            disabled={isSoldOut}
            className={`rounded-md px-6 ${isSoldOut ? 'bg-gray-200 text-gray-400' : 'bg-gold-primary hover:bg-gold-dark text-white'}`}
          >
            {isSoldOut ? 'Sold Out' : 'Book Now'}
          </Button>
        </div>
      </div>
    </div>
  );
}
