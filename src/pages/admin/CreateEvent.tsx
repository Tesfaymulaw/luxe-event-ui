import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';
import { 
  Calendar, 
  MapPin, 
  DollarSign, 
  Users, 
  Image as ImageIcon, 
  Loader2, 
  ChevronLeft, 
  Clock,
  Tag,
  Sparkles
} from 'lucide-react';

const eventSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  location: z.string().min(3, 'Location is required'),
  category: z.string().min(1, 'Category is required'),
  price: z.string().refine((val) => !isNaN(Number(val)), 'Must be a valid number'),
  capacity: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, 'Capacity must be at least 1'),
  image_url: z.string().url('Must be a valid URL').optional().or(z.literal('')),
});

type EventFormValues = z.infer<typeof eventSchema>;

export function CreateEvent() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<EventFormValues>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      title: '',
      description: '',
      date: '',
      time: '',
      location: '',
      category: 'Music',
      price: '0',
      capacity: '100',
      image_url: ''
    }
  });

  const onSubmit = async (values: EventFormValues) => {
    setIsLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('You must be logged in to create an event.');

      const { error } = await supabase.from('events').insert({
        title: values.title,
        description: values.description,
        date: values.date,
        time: values.time,
        location: values.location,
        category: values.category,
        price: parseFloat(values.price),
        capacity: parseInt(values.capacity, 10),
        image_url: values.image_url || null,
        organizer_id: user.id
      });

      if (error) throw error;

      toast.success('Event created successfully!');
      navigate('/admin/dashboard');
    } catch (error: any) {
      toast.error(error.message || 'Failed to create event');
    } finally {
      setIsLoading(false);
    }
  };

  const imageUrl = form.watch('image_url');

  return (
    <div className="min-h-screen bg-white-off">
      {/* Hero Header */}
      <div className="relative h-64 md:h-80 w-full overflow-hidden">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/e9e4c08d-12b3-4f08-a0d1-5def72bc2fcc/create-event-bg-c2a5b980-1781271237240.webp" 
          alt="Create Event Header" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brown-overlay flex flex-col items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white playfair mb-4">Create New Event</h1>
            <p className="text-gold-light text-lg poppins max-w-2xl">
              Bring your vision to life. Fill in the details below to host an unforgettable experience.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-16 pb-20 relative z-10">
        <div className="max-w-4xl mx-auto">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/admin/dashboard')}
            className="mb-6 text-white hover:bg-white/20 transition-colors"
          >
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>

          <Card className="border-none shadow-xl rounded-3xl overflow-hidden bg-white">
            <CardContent className="p-8 md:p-12">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">
                  {/* General Information Section */}
                  <section>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 bg-gold-light rounded-lg">
                        <Sparkles className="h-5 w-5 text-gold-primary" />
                      </div>
                      <h2 className="text-2xl font-semibold text-brown-deep playfair">General Information</h2>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-6">
                      <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700 font-medium">Event Title</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="e.g., Grand Gala Night 2024" 
                                className="h-12 rounded-xl border-gray-200 focus:border-gold-primary focus:ring-gold-primary" 
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700 font-medium">Description</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="What makes this event special? Share the details..." 
                                className="min-h-[150px] rounded-xl border-gray-200 focus:border-gold-primary focus:ring-gold-primary resize-none" 
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </section>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Date & Time Section */}
                    <section className="space-y-6">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-gold-light rounded-lg">
                          <Calendar className="h-5 w-5 text-gold-primary" />
                        </div>
                        <h2 className="text-xl font-semibold text-brown-deep playfair">When & Where</h2>
                      </div>

                      <FormField
                        control={form.control}
                        name="date"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700 font-medium flex items-center gap-2">
                              <Calendar className="h-4 w-4" /> Date
                            </FormLabel>
                            <FormControl>
                              <Input 
                                type="date" 
                                className="h-12 rounded-xl border-gray-200" 
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="time"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700 font-medium flex items-center gap-2">
                              <Clock className="h-4 w-4" /> Time
                            </FormLabel>
                            <FormControl>
                              <Input 
                                type="time" 
                                className="h-12 rounded-xl border-gray-200" 
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="location"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700 font-medium flex items-center gap-2">
                              <MapPin className="h-4 w-4" /> Location
                            </FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="e.g., Sheraton Addis, Ballroom" 
                                className="h-12 rounded-xl border-gray-200" 
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </section>

                    {/* Pricing & Category Section */}
                    <section className="space-y-6">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-gold-light rounded-lg">
                          <Tag className="h-5 w-5 text-gold-primary" />
                        </div>
                        <h2 className="text-xl font-semibold text-brown-deep playfair">Details & Pricing</h2>
                      </div>

                      <FormField
                        control={form.control}
                        name="category"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700 font-medium flex items-center gap-2">
                              <Tag className="h-4 w-4" /> Category
                            </FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-12 rounded-xl border-gray-200">
                                  <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="Music">Music</SelectItem>
                                <SelectItem value="Tech">Technology</SelectItem>
                                <SelectItem value="Art">Art & Culture</SelectItem>
                                <SelectItem value="Sports">Sports</SelectItem>
                                <SelectItem value="Business">Business</SelectItem>
                                <SelectItem value="Networking">Networking</SelectItem>
                                <SelectItem value="Other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="price"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-gray-700 font-medium flex items-center gap-2">
                                <DollarSign className="h-4 w-4" /> Price (ETB)
                              </FormLabel>
                              <FormControl>
                                <Input 
                                  type="number" 
                                  placeholder="0" 
                                  className="h-12 rounded-xl border-gray-200" 
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="capacity"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-gray-700 font-medium flex items-center gap-2">
                                <Users className="h-4 w-4" /> Capacity
                              </FormLabel>
                              <FormControl>
                                <Input 
                                  type="number" 
                                  placeholder="100" 
                                  className="h-12 rounded-xl border-gray-200" 
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="image_url"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700 font-medium flex items-center gap-2">
                              <ImageIcon className="h-4 w-4" /> Image URL
                            </FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="https://example.com/event.jpg" 
                                className="h-12 rounded-xl border-gray-200" 
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </section>
                  </div>

                  {/* Image Preview */}
                  {imageUrl && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="rounded-2xl overflow-hidden h-48 border border-gray-200"
                    >
                      <img 
                        src={imageUrl} 
                        alt="Preview" 
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&auto=format&fit=crop';
                        }}
                      />
                    </motion.div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-4 pt-10 border-t border-gray-100">
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => navigate('/admin/dashboard')}
                      className="h-14 flex-1 rounded-xl text-brown-deep border-gray-200 hover:bg-gray-50 text-lg font-medium transition-all"
                    >
                      Cancel
                    </Button>
                    <Button 
                      type="submit" 
                      disabled={isLoading}
                      className="h-14 flex-[2] rounded-xl bg-gold-primary hover:bg-gold-dark text-white text-lg font-bold shadow-lg shadow-gold-primary/20 transition-all active:scale-[0.98]"
                    >
                      {isLoading ? (
                        <div className="flex items-center gap-2">
                          <Loader2 className="h-5 w-5 animate-spin" />
                          <span>Publishing Event...</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <Sparkles className="h-5 w-5" />
                          <span>Publish Event</span>
                        </div>
                      )}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
