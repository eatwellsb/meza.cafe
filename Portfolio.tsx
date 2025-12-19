import Layout from "@/components/Layout";
import { Calendar, Users } from "lucide-react";

interface Event {
  id: string;
  organization: string;
  eventName: string;
  eventType: string;
  date: string;
  guestCount: number;
  description: string;
}

const events: Event[] = [
  {
    id: "1",
    organization: "Community Foundation of St. Joseph County",
    eventName: "Scholar Success Fest",
    eventType: "Educational Event",
    date: "October 2025",
    guestCount: 75,
    description: "Signature barista service for student success celebration event. French press coffee service with local ingredients and sustainable practices."
  },
  {
    id: "2",
    organization: "Notre Dame: Cavanaugh Hall",
    eventName: "First Day of Class Café Service",
    eventType: "University Event",
    date: "August 2025",
    guestCount: 175,
    description: "Large-scale café service for university residence hall welcome event. French press coffee, lemonades, and specialty drinks for first-year students."
  },
  {
    id: "3",
    organization: "South Bend Elkhart Regional Partnership",
    eventName: "Café Service for Idea Week",
    eventType: "Corporate/Innovation Event",
    date: "April 2025",
    guestCount: 175,
    description: "Multi-day café service supporting innovation week activities. Handcrafted beverages with local ingredients for creative professionals and entrepreneurs."
  },
  {
    id: "4",
    organization: "Notre Dame: Student Union Board",
    eventName: "Mobile Café for Stress Reliever Event",
    eventType: "Wellness Event",
    date: "April 2025",
    guestCount: 200,
    description: "Traveling café service for student wellness and stress relief event. Comforting beverages made with local, sustainable ingredients to support student wellbeing."
  },
  {
    id: "5",
    organization: "Holy Cross College",
    eventName: "Mobile Café & Breakfast Service",
    eventType: "Community Event",
    date: "April 2025",
    guestCount: 50,
    description: "Morning café and breakfast service featuring French press coffee and specialty beverages. Community gathering with local, sustainable focus."
  },
  {
    id: "6",
    organization: "Private Graduation Party",
    eventName: "Leigha Graduation Celebration",
    eventType: "Private Celebration",
    date: "June 2025",
    guestCount: 75,
    description: "Signature barista service for graduation celebration. Handcrafted beverages featuring local ingredients, served by student baristas gaining real-world experience."
  },
  {
    id: "7",
    organization: "Redemption City Church",
    eventName: "5 Year Anniversary Celebration",
    eventType: "Religious Organization Event",
    date: "2025",
    guestCount: 160,
    description: "Café service for church anniversary celebration. French press coffee and specialty beverages served with care, supporting community and student mentorship."
  },
  {
    id: "8",
    organization: "Redemption City Church",
    eventName: "Community Block Party",
    eventType: "Community Event",
    date: "2025",
    guestCount: 120,
    description: "Traveling café service for community block party. Locally sourced beverages bringing neighbors together while supporting student employment and sustainability."
  }
];

export default function Portfolio() {
  const totalEvents = events.length;
  const totalGuests = events.reduce((sum, event) => sum + event.guestCount, 0);
  const avgGuestCount = Math.round(totalGuests / totalEvents);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-zinc-900/50 to-background border-b border-white/5">
        <div className="container">
          <div className="text-center mb-12">
            <h1 className="font-heading text-5xl md:text-6xl text-white uppercase mb-4">
              Our <span className="text-primary">Portfolio</span>
            </h1>
            <p className="font-mono text-muted-foreground max-w-2xl mx-auto text-lg">
              Showcasing the organizations and events we've served with locally sourced coffee, sustainable practices, and meaningful student mentorship.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="bg-zinc-900/50 border border-white/10 p-8 rounded-lg">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-primary/10 p-3 rounded-lg border border-primary/20">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Events Served</p>
                  <p className="font-heading text-3xl text-white font-bold">{totalEvents}</p>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900/50 border border-white/10 p-8 rounded-lg">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-primary/10 p-3 rounded-lg border border-primary/20">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Total Guests Served</p>
                  <p className="font-heading text-3xl text-white font-bold">{totalGuests.toLocaleString()}</p>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900/50 border border-white/10 p-8 rounded-lg">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-primary/10 p-3 rounded-lg border border-primary/20">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Avg. Guests/Event</p>
                  <p className="font-heading text-3xl text-white font-bold">{avgGuestCount}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events List */}
      <section className="py-24 bg-background">
        <div className="container">
          <h2 className="font-heading text-3xl text-white uppercase mb-12">Events We've Served</h2>
          
          <div className="space-y-6">
            {events.map((event) => (
              <div 
                key={event.id}
                className="group bg-zinc-900/50 border border-white/10 hover:border-primary/30 p-8 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                  {/* Event Info */}
                  <div className="flex-1">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex-1">
                        <h3 className="font-heading text-2xl text-white uppercase mb-2">
                          {event.organization}
                        </h3>
                        <p className="font-heading text-lg text-primary uppercase tracking-wider mb-3">
                          {event.eventName}
                        </p>
                        <p className="font-mono text-muted-foreground mb-4">
                          {event.description}
                        </p>
                        
                        {/* Event Details */}
                        <div className="flex flex-wrap gap-6 mt-4">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-primary" />
                            <span className="font-mono text-sm text-muted-foreground">{event.date}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-primary" />
                            <span className="font-mono text-sm text-muted-foreground">{event.guestCount} guests</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Guest Count Card */}
                  <div className="md:text-right md:min-w-[150px]">
                    <div className="bg-primary/10 border border-primary/20 rounded-lg p-6 text-center">
                      <p className="font-mono text-xs text-primary uppercase tracking-widest mb-2">Guests</p>
                      <p className="font-heading text-4xl text-white font-bold">{event.guestCount}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-background border-t border-white/5">
        <div className="container">
          <h2 className="font-heading text-3xl text-white uppercase mb-12 text-center">What Our Clients Say</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-1 gap-8 max-w-3xl mx-auto">
            {/* Testimonial Card */}
            <div className="bg-zinc-900/50 border border-white/10 p-8 rounded-lg">
              <div className="mb-6">
                <p className="text-white text-lg leading-relaxed italic">
                  "The people that work here are absolutely amazing. The coffee is insane I had so many people text me about how good it was. And more than that, they were so quick to respond to emails were so kind and so good at their jobs."
                </p>
              </div>
              <div className="border-t border-white/10 pt-6">
                <p className="font-heading text-primary uppercase tracking-wider mb-1">Notre Dame: Student Union Board</p>
                <p className="font-mono text-sm text-muted-foreground">Mobile Cafe for Stress Reliever Event</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-zinc-900/50 border-t border-white/5">
        <div className="container text-center">
          <h2 className="font-heading text-4xl md:text-5xl text-white uppercase mb-6">
            Ready to Add Your Event?
          </h2>
          <p className="font-mono text-muted-foreground max-w-2xl mx-auto mb-8 text-lg">
            Join our growing list of satisfied organizations. Let's create an unforgettable café experience for your next gathering.
          </p>
          <a href="/book" className="inline-block bg-primary text-black font-heading uppercase tracking-wider px-8 py-4 rounded-lg hover:bg-primary/90 transition-colors duration-300">
            Book Your Event
          </a>
        </div>
      </section>
    </Layout>
  );
}
