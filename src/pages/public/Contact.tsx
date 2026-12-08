import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Instagram, Facebook, Twitter, Linkedin, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success('Message sent successfully! We will get back to you soon.', {
        description: 'Thank you for contacting Natna Event Management.',
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-white py-20 border-b border-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-gold-primary text-sm font-bold uppercase tracking-widest mb-2 inter">Get in Touch</h2>
          <h1 className="text-4xl md:text-6xl font-bold playfair text-dark-text mb-6">Contact Us</h1>
          <div className="w-24 h-1 bg-gold-primary mx-auto rounded-full mb-8"></div>
          <p className="text-gray-600 max-w-2xl mx-auto inter text-lg">
            Have a question or planning an event? We're here to help you make it extraordinary.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white-off">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-12 rounded-2xl shadow-lg border border-gray-100"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-gold-primary/10 rounded-full flex items-center justify-center text-gold-primary">
                  <MessageSquare size={24} />
                </div>
                <h3 className="text-2xl font-bold poppins text-dark-text">Send us a message</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 inter ml-1">Full Name</label>
                    <Input 
                      required 
                      placeholder="John Doe" 
                      className="h-12 border-gray-200 focus:border-gold-primary focus:ring-gold-primary/20 inter"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 inter ml-1">Email Address</label>
                    <Input 
                      required 
                      type="email" 
                      placeholder="john@example.com" 
                      className="h-12 border-gray-200 focus:border-gold-primary focus:ring-gold-primary/20 inter"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 inter ml-1">Subject</label>
                  <Input 
                    required 
                    placeholder="Event Inquiry" 
                    className="h-12 border-gray-200 focus:border-gold-primary focus:ring-gold-primary/20 inter"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 inter ml-1">Your Message</label>
                  <Textarea 
                    required 
                    placeholder="How can we help you?" 
                    className="min-h-[150px] border-gray-200 focus:border-gold-primary focus:ring-gold-primary/20 inter resize-none"
                  />
                </div>

                <Button 
                  disabled={isSubmitting}
                  className="w-full bg-gold-primary hover:bg-gold-dark text-white h-14 rounded-lg text-lg poppins transition-all duration-300 shadow-md"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      />
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send size={20} />
                      Send Message
                    </span>
                  )}
                </Button>
              </form>
            </motion.div>

            {/* Contact Info & Map */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <div className="space-y-8">
                <h3 className="text-3xl font-bold playfair text-dark-text">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center text-gold-primary shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold poppins text-dark-text">Our Office</h4>
                      <p className="text-gray-600 inter">Skylight Hotel, 4th Floor, Room 402<br />Bole, Addis Ababa, Ethiopia</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center text-gold-primary shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold poppins text-dark-text">Phone Number</h4>
                      <p className="text-gray-600 inter">+251 911 23 45 67<br />+251 116 78 90 12</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center text-gold-primary shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold poppins text-dark-text">Email Address</h4>
                      <p className="text-gray-600 inter">info@natnaevent.com<br />support@natnaevent.com</p>
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  <h4 className="font-bold poppins text-dark-text mb-4">Follow Us</h4>
                  <div className="flex gap-4">
                    {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                      <a 
                        key={i} 
                        href="#" 
                        className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center text-gray-600 hover:text-gold-primary hover:shadow-md transition-all"
                      >
                        <Icon size={20} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="relative rounded-2xl overflow-hidden h-72 shadow-lg border border-gray-200">
                <div className="absolute inset-0 bg-gray-100 flex items-center justify-center overflow-hidden">
                  <img 
                    src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/e9e4c08d-12b3-4f08-a0d1-5def72bc2fcc/partners-logos-dc8d982b-1780856792760.webp" 
                    alt="Map location" 
                    className="w-full h-full object-cover opacity-30 grayscale"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-12 h-12 bg-gold-primary text-white rounded-full flex items-center justify-center mb-4 shadow-lg animate-bounce">
                      <MapPin size={24} />
                    </div>
                    <h4 className="text-dark-text font-bold poppins mb-1">Natna Event HQ</h4>
                    <p className="text-gray-500 text-sm inter">Addis Ababa, Ethiopia</p>
                    <Button variant="outline" size="sm" className="mt-4 border-gold-primary text-gold-primary hover:bg-gold-primary hover:text-white">
                      Get Directions
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}