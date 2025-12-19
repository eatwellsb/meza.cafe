import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Clock, MapPin } from "lucide-react";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-bg.jpg" 
            alt="Industrial Coffee Bar" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-block border border-primary/50 bg-black/30 backdrop-blur-sm px-4 py-1 mb-4">
              <span className="font-mono text-xs text-primary uppercase tracking-[0.2em]">Mobile Café • Community Impact</span>
            </div>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.9] uppercase tracking-tight">
              Your Coffee. <br />
              <span className="text-primary">Their Future.</span>
            </h1>
            <p className="font-sans text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed border-l-2 border-primary pl-6">
              Meza Café is a traveling barista team serving handcrafted coffee and beverages while creating meaningful first-job experiences for local students. Every cup supports youth development and strengthens our community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/book">
                <Button className="btn-industrial text-lg px-8 py-6 h-auto">
                  Book an Event
                </Button>
              </Link>
              <Link href="/menu">
                <Button variant="outline" className="font-heading uppercase tracking-wider border-white/30 text-white hover:bg-white hover:text-black transition-all duration-300 px-8 py-6 h-auto rounded-none text-lg">
                  View Menu
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
          <div className="w-[1px] h-24 bg-gradient-to-b from-transparent via-primary to-transparent" />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background relative">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Feature 1 */}
            <div className="group space-y-4">
              <div className="h-1 w-12 bg-primary group-hover:w-24 transition-all duration-500" />
              <h3 className="font-heading text-3xl text-white uppercase">Hyper-Local <br/>Sourcing</h3>
              <p className="text-muted-foreground font-mono text-sm leading-relaxed">
                Milk, honey, lavender, and maple syrup from local growers. Ethiopian single-origin coffee roasted fresh in South Bend. Brewed using French press immersion method for scale and quality. Every ingredient chosen with integrity.
              </p>
            </div>
            
            {/* Feature 2 */}
            <div className="group space-y-4">
              <div className="h-1 w-12 bg-primary group-hover:w-24 transition-all duration-500" />
              <h3 className="font-heading text-3xl text-white uppercase">Student <br/>Mentorship</h3>
              <p className="text-muted-foreground font-mono text-sm leading-relaxed">
                We provide students with a meaningful first job, mentorship, and real-world experience designed to build confidence, character, and community.
              </p>
            </div>
            
            {/* Feature 3 */}
            <div className="group space-y-4">
              <div className="h-1 w-12 bg-primary group-hover:w-24 transition-all duration-500" />
              <h3 className="font-heading text-3xl text-white uppercase">Sustainable <br/>Practices</h3>
              <p className="text-muted-foreground font-mono text-sm leading-relaxed">
                100% biodegradable cups, zero plastic lids, home-compostable materials, and mindful sourcing. Better for the planet, better for our city.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Image Grid / Services Teaser */}
      <section className="py-0">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 h-[60vh] md:h-[40vh]">
          <div className="relative group overflow-hidden">
            <img src="/images/service-coffee.jpg" alt="Coffee Drinks" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" />
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/20 transition-colors duration-500 flex items-center justify-center">
              <h3 className="font-heading text-2xl text-white uppercase tracking-widest border-2 border-white px-4 py-2">Coffee Drinks</h3>
            </div>
          </div>
          <div className="relative group overflow-hidden">
            <img src="/images/service-lemonade.jpg" alt="Lemonades" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" />
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/20 transition-colors duration-500 flex items-center justify-center">
              <h3 className="font-heading text-2xl text-white uppercase tracking-widest border-2 border-white px-4 py-2">Lemonades</h3>
            </div>
          </div>
          <div className="relative group overflow-hidden">
            <img src="/images/service-hot-chocolate.jpg" alt="Hot Chocolate" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" />
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/20 transition-colors duration-500 flex items-center justify-center">
              <h3 className="font-heading text-2xl text-white uppercase tracking-widest border-2 border-white px-4 py-2">Hot Chocolate</h3>
            </div>
          </div>
          <div className="relative group overflow-hidden bg-zinc-900 flex flex-col items-center justify-center p-8 text-center border-l border-white/10">
            <h3 className="font-heading text-3xl text-primary uppercase mb-4">Full Menu</h3>
            <p className="font-mono text-sm text-muted-foreground mb-8">Coffee, lemonades, steamers, and specialty drinks crafted with local ingredients and served with care.</p>
            <Link href="/menu">
              <Button variant="link" asChild className="text-white hover:text-primary uppercase tracking-widest font-bold flex items-center gap-2">
                <span>View Menu <ArrowRight className="h-4 w-4" /></span>
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-zinc-900/50 border-y border-white/5">
        <div className="container">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-full md:w-1/2">
              <img src="/images/event-service.jpg" alt="Meza Café Event Service" className="w-full h-auto shadow-2xl border border-white/10 grayscale hover:grayscale-0 transition-all duration-700" />
            </div>
            <div className="w-full md:w-1/2 space-y-8">
              <h2 className="font-heading text-4xl md:text-5xl text-white uppercase">Simple, <span className="text-primary">Impactful</span> Service</h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="mt-1 bg-primary/10 p-2 h-fit rounded-sm border border-primary/20">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-heading text-xl text-white uppercase mb-2">Two Service Options</h4>
                    <p className="text-muted-foreground font-mono text-sm">Signature Barista Service ($8/person) or Drop-Off Catering ($6/person). Choose what works best for your event.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="mt-1 bg-primary/10 p-2 h-fit rounded-sm border border-primary/20">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-heading text-xl text-white uppercase mb-2">Local + Sustainable</h4>
                    <p className="text-muted-foreground font-mono text-sm">Every ingredient sourced locally. 100% compostable cups and zero plastic. Every event strengthens our community.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="mt-1 bg-primary/10 p-2 h-fit rounded-sm border border-primary/20">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-heading text-xl text-white uppercase mb-2">Student Mentorship</h4>
                    <p className="text-muted-foreground font-mono text-sm">Every drink is made by a student gaining real-world experience, mentorship, and building confidence for their future.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Story Section */}
      <section className="py-24 bg-zinc-900/30 border-y border-white/5">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl text-white uppercase mb-4">The <span className="text-primary">Meza Café</span> Story</h2>
            <p className="font-mono text-muted-foreground max-w-2xl mx-auto">Three pillars driving everything we do: local sourcing, sustainability, and student impact.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Local Sourcing */}
            <div className="group relative overflow-hidden h-96 border border-white/10 hover:border-primary/50 transition-colors">
              <img src="/images/local-sourcing.jpg" alt="Local Sourcing" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                <div>
                  <h3 className="font-heading text-2xl text-white uppercase mb-2">Local <span className="text-primary">Sourcing</span></h3>
                  <p className="font-mono text-sm text-gray-300">Every ingredient from South Bend growers. Ethiopian coffee roasted fresh locally.</p>
                </div>
              </div>
            </div>
            
            {/* Student Mentorship */}
            <div className="group relative overflow-hidden h-96 border border-white/10 hover:border-primary/50 transition-colors">
              <img src="/images/student-barista.jpg" alt="Student Barista" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                <div>
                  <h3 className="font-heading text-2xl text-white uppercase mb-2">Student <span className="text-primary">Mentorship</span></h3>
                  <p className="font-mono text-sm text-gray-300">Meaningful first jobs. Real-world experience. Building confidence and character.</p>
                </div>
              </div>
            </div>
            
            {/* Sustainable Events */}
            <div className="group relative overflow-hidden h-96 border border-white/10 hover:border-primary/50 transition-colors">
              <img src="/images/sustainable-event.jpg" alt="Sustainable Event" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                <div>
                  <h3 className="font-heading text-2xl text-white uppercase mb-2">Sustainable <span className="text-primary">Impact</span></h3>
                  <p className="font-mono text-sm text-gray-300">100% biodegradable cups, zero plastic, home-compostable materials throughout.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-bg.jpg')] bg-cover bg-center opacity-10 grayscale" />
        <div className="container relative z-10 text-center">
          <h2 className="font-heading text-5xl md:text-7xl text-white uppercase mb-8">Elevate Your <span className="text-primary">Event</span></h2>
          <p className="font-mono text-muted-foreground max-w-xl mx-auto mb-12 text-lg">
            Bring a locally sourced, student-powered, intentionally crafted café experience to your next gathering.
          </p>
          <Link href="/book">
            <Button className="btn-industrial text-xl px-12 py-8 h-auto">
              Book Now
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
