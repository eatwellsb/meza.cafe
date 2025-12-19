import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Check } from "lucide-react";

export default function Services() {
  const packages = [
    {
      name: "Drop-Off Catering",
      price: "$6",
      perPerson: true,
      description: "Pre-made drinks delivered and set up. Perfect for self-service events.",
      features: [
        "Pre-selected drink menu",
        "100% compostable cups & lids",
        "Setup and cleanup included",
        "Local ingredients throughout",
        "Minimum 10 guests",
        "Sustainable packaging"
      ]
    },
    {
      name: "Signature Barista Service",
      price: "$8",
      perPerson: true,
      description: "Full café experience with our student baristas crafting each drink.",
      features: [
        "Student barista team on-site",
        "Drinks made to order",
        "Professional café setup",
        "Full mentorship experience visible",
        "100% compostable materials",
        "Minimum 10 guests"
      ],
      featured: true
    }
  ];

  const addOns = [
    {
      name: "Iced Options",
      price: "+$1.25",
      perPerson: true,
      description: "Offer hot and iced versions of all drinks"
    },
    {
      name: "Custom Specialty Drinks",
      price: "+$2",
      perPerson: true,
      description: "Unique drinks like chai, matcha, or event-specific creations"
    }
  ];

  return (
    <Layout>
      <div className="bg-background min-h-screen pb-24">
        {/* Header */}
        <div className="bg-zinc-900 py-24 border-b border-white/10">
          <div className="container text-center">
            <h1 className="font-heading text-5xl md:text-6xl text-white uppercase mb-6">Our <span className="text-primary">Services</span></h1>
            <p className="font-mono text-muted-foreground max-w-2xl mx-auto">
              Two flexible service options designed for your event. Both include our commitment to local sourcing, student mentorship, and sustainable practices.
            </p>
          </div>
        </div>

        {/* Service Packages */}
        <div className="container -mt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {packages.map((pkg, index) => (
              <div 
                key={index} 
                className={`relative flex flex-col bg-card border ${pkg.featured ? 'border-primary shadow-[0_0_30px_rgba(242,240,235,0.15)]' : 'border-white/10'} p-8 transition-transform hover:-translate-y-2 duration-300`}
              >
                {pkg.featured && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-black font-heading uppercase text-sm font-bold px-4 py-1 tracking-widest">
                    Most Popular
                  </div>
                )}
                
                <div className="mb-8 text-center">
                  <h3 className="font-heading text-2xl text-white uppercase mb-2">{pkg.name}</h3>
                  <div className="flex items-baseline justify-center gap-1 mb-4">
                    <span className="font-heading text-4xl text-primary">{pkg.price}</span>
                    {pkg.perPerson && <span className="font-mono text-sm text-muted-foreground">/person</span>}
                  </div>
                  <p className="font-mono text-xs text-muted-foreground leading-relaxed px-4">
                    {pkg.description}
                  </p>
                </div>

                <ul className="space-y-4 mb-8 flex-grow">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary shrink-0" />
                      <span className="font-sans text-sm text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link href="/book">
                  <Button className={`w-full ${pkg.featured ? 'btn-industrial' : 'variant-outline border-white/20 text-white hover:bg-white hover:text-black rounded-none uppercase font-heading tracking-wider py-6'}`}>
                    Book This Service
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Add-Ons Section */}
        <div className="container mt-24">
          <div className="mb-12">
            <h2 className="font-heading text-4xl text-white uppercase mb-8">Enhance Your <span className="text-primary">Experience</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {addOns.map((addon, index) => (
                <div key={index} className="border border-white/10 p-6 bg-zinc-900/50">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-heading text-lg text-white uppercase">{addon.name}</h4>
                    <span className="font-heading text-xl text-primary">{addon.price}</span>
                  </div>
                  {addon.perPerson && <span className="font-mono text-xs text-muted-foreground">/person</span>}
                  <p className="font-mono text-sm text-muted-foreground mt-2">{addon.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-heading text-4xl text-white uppercase mb-8">How It <span className="text-primary">Works</span></h2>
              <div className="space-y-6">
                <div className="border-b border-white/10 pb-6">
                  <div className="flex gap-4 mb-3">
                    <div className="font-heading text-2xl text-primary font-bold">01</div>
                    <div>
                      <h4 className="font-heading text-lg text-white uppercase mb-2">Choose Your Service</h4>
                      <p className="font-mono text-sm text-muted-foreground">Select between Drop-Off Catering or Signature Barista Service based on your event needs.</p>
                    </div>
                  </div>
                </div>
                <div className="border-b border-white/10 pb-6">
                  <div className="flex gap-4 mb-3">
                    <div className="font-heading text-2xl text-primary font-bold">02</div>
                    <div>
                      <h4 className="font-heading text-lg text-white uppercase mb-2">Select Your Menu</h4>
                      <p className="font-mono text-sm text-muted-foreground">Pick your drinks from our menu. Add iced options or custom specialty drinks as desired.</p>
                    </div>
                  </div>
                </div>
                <div className="border-b border-white/10 pb-6">
                  <div className="flex gap-4 mb-3">
                    <div className="font-heading text-2xl text-primary font-bold">03</div>
                    <div>
                      <h4 className="font-heading text-lg text-white uppercase mb-2">Confirm Details</h4>
                      <p className="font-mono text-sm text-muted-foreground">Tell us guest count, date, time, and location. We'll confirm availability and send details.</p>
                    </div>
                  </div>
                </div>
                <div className="pb-6">
                  <div className="flex gap-4 mb-3">
                    <div className="font-heading text-2xl text-primary font-bold">04</div>
                    <div>
                      <h4 className="font-heading text-lg text-white uppercase mb-2">Enjoy Your Event</h4>
                      <p className="font-mono text-sm text-muted-foreground">We arrive early, set up, and deliver an unforgettable café experience with zero stress.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-[500px] border border-white/10 p-4">
              <div className="absolute inset-0 bg-[url('/images/sustainable-event.jpg')] bg-cover bg-center opacity-50 grayscale" />
              <div className="relative z-10 h-full border border-white/20 flex items-center justify-center">
                <div className="text-center p-8 bg-black/80 backdrop-blur-sm border border-primary/30 max-w-xs">
                  <h3 className="font-heading text-2xl text-white uppercase mb-4">Questions?</h3>
                  <p className="font-mono text-sm text-muted-foreground mb-6">Minimum 10 guests. Custom requests welcome. Every event is unique.</p>
                  <Link href="/book">
                    <Button variant="link" asChild className="text-primary hover:text-white uppercase tracking-widest">
                      <span>Get in Touch</span>
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
