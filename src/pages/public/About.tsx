import { motion } from 'framer-motion';
import { Target, Eye, Users, Award, CheckCircle2 } from 'lucide-react';

const teamMembers = [
  {
    name: 'Selamawit Tekle',
    role: 'Founder & CEO',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/e9e4c08d-12b3-4f08-a0d1-5def72bc2fcc/team-member-1-0a1de031-1780856793055.webp',
    bio: 'With over 15 years of experience in luxury event management.'
  },
  {
    name: 'Dawit Abebe',
    role: 'Operations Director',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/e9e4c08d-12b3-4f08-a0d1-5def72bc2fcc/team-member-2-ba6eb54e-1780856792712.webp',
    bio: 'Expert in logistical planning and large-scale event coordination.'
  },
  {
    name: 'Eden Yosef',
    role: 'Creative Lead',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/e9e4c08d-12b3-4f08-a0d1-5def72bc2fcc/team-member-3-c51862fe-1780856792991.webp',
    bio: 'Bringing innovative design concepts to every celebration.'
  },
  {
    name: 'Yared Gebre',
    role: 'Technical Lead',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/e9e4c08d-12b3-4f08-a0d1-5def72bc2fcc/team-1-99774759-1780856792924.webp',
    bio: 'Ensuring seamless technical execution and digital integration.'
  }
];

const partners = [
  'Skylight Hotel',
  'Science Museum',
  'Ethiopian Airlines',
  'Addis Events',
  'Gold Luxury'
];

export function About() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-brown-overlay z-10" />
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/e9e4c08d-12b3-4f08-a0d1-5def72bc2fcc/about-hero-97514c4c-1780856792865.webp" 
          alt="About Natna" 
          className="w-full h-full object-cover"
        />
        <div className="relative z-20 text-center text-white px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold playfair mb-4"
          >
            Our Story
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/80 max-w-2xl mx-auto inter"
          >
            Crafting unforgettable experiences and setting new standards in event excellence across Ethiopia.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-gold-primary text-sm font-bold uppercase tracking-widest mb-2 inter">Est. 2015</h2>
              <h3 className="text-4xl font-bold playfair text-dark-text mb-6">A Legacy of Excellence</h3>
              <p className="text-gray-600 mb-6 leading-relaxed inter">
                Natna Event Management began with a simple vision: to transform how events are experienced in Ethiopia. What started as a small team of passionate planners has grown into the nation's premier event management platform, serving thousands of clients and hosting hundreds of high-profile events.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed inter">
                We believe that every event is a story waiting to be told. Our role is to provide the canvas, the colors, and the expertise to make that story extraordinary. From corporate galas to intimate weddings, we bring a touch of luxury and meticulous attention to detail to everything we touch.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold-light/30 flex items-center justify-center text-gold-primary">
                    <Award size={20} />
                  </div>
                  <span className="font-bold text-dark-text inter">Award Winning</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold-light/30 flex items-center justify-center text-gold-primary">
                    <CheckCircle2 size={20} />
                  </div>
                  <span className="font-bold text-dark-text inter">Certified Planners</span>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-gold-primary z-0" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-gold-primary z-0" />
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/e9e4c08d-12b3-4f08-a0d1-5def72bc2fcc/vision-mission-6d7ae3c5-1780856793096.webp" 
                alt="Vision" 
                className="relative z-10 rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-brown-deep text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white/5 border border-white/10 p-10 rounded-2xl backdrop-blur-sm"
            >
              <div className="w-16 h-16 bg-gold-primary rounded-full flex items-center justify-center mb-6">
                <Target size={32} />
              </div>
              <h4 className="text-3xl font-bold playfair mb-4">Our Mission</h4>
              <p className="text-white/70 leading-relaxed inter">
                To empower event organizers and attendees through an intuitive, luxurious, and secure platform that facilitates the creation and discovery of world-class events in Ethiopia and beyond.
              </p>
            </motion.div>
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white/5 border border-white/10 p-10 rounded-2xl backdrop-blur-sm"
            >
              <div className="w-16 h-16 bg-gold-primary rounded-full flex items-center justify-center mb-6">
                <Eye size={32} />
              </div>
              <h4 className="text-3xl font-bold playfair mb-4">Our Vision</h4>
              <p className="text-white/70 leading-relaxed inter">
                To be the leading digital ecosystem for the African event industry, known for our commitment to excellence, innovation, and the promotion of rich cultural and professional experiences.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white-off">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-gold-primary text-sm font-bold uppercase tracking-widest mb-2 inter">The Minds Behind Natna</h2>
            <h3 className="text-4xl md:text-5xl font-bold playfair text-dark-text mb-4">Meet Our Experts</h3>
            <div className="w-24 h-1 bg-gold-primary mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-80 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gold-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6 text-center text-white">
                    <p className="text-sm inter italic">"{member.bio}"</p>
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h5 className="text-xl font-bold poppins text-dark-text">{member.name}</h5>
                  <p className="text-gold-primary font-medium inter text-sm uppercase tracking-wider">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {partners.map((partner, index) => (
              <div key={index} className="flex items-center gap-2">
                <Users className="text-dark-text" size={24} />
                <span className="text-xl font-bold poppins text-dark-text tracking-tighter">{partner}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}