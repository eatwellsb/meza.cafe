import Layout from "@/components/Layout";

export default function Menu() {
  const menuCategories = [
    {
      title: "Coffee",
      items: [
        { name: "Maple Vanilla", desc: "Local maple syrup with smooth vanilla notes" },
        { name: "Lavender Honey", desc: "Locally sourced lavender with raw honey" },
        { name: "Irish Coffee", desc: "Classic Irish coffee with local cream" },
        { name: "Tanzania Mocha", desc: "Rich mocha with Ethiopian single-origin" },
        { name: "Pure Coffee", desc: "Our signature Ethiopian single-origin brew" },
      ]
    },
    {
      title: "Lemonades",
      items: [
        { name: "Pure Lemonade", desc: "Fresh lemon with local honey" },
        { name: "Lavender Lemonade", desc: "Locally sourced lavender with fresh lemon" },
      ]
    },
    {
      title: "Specialty",
      items: [
        { name: "Hot Chocolate", desc: "Premium chocolate with local steamed milk" },
        { name: "Vanilla Steamer", desc: "Steamed milk with vanilla" },
        { name: "Lavender Steamer", desc: "Steamed milk with local lavender" },
      ]
    }
  ];

  return (
    <Layout>
      <div className="bg-background min-h-screen">
        {/* Header */}
        <div className="relative py-32 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="/images/service-coffee.jpg" 
              alt="Meza Café Menu" 
              className="w-full h-full object-cover opacity-30 grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
          </div>
          <div className="relative z-10 text-center container">
            <h1 className="font-heading text-6xl md:text-8xl text-white uppercase tracking-tighter mb-4">
              The <span className="text-primary">Menu</span>
            </h1>
            <div className="h-1 w-24 bg-primary mx-auto mb-6" />
            <p className="font-mono text-muted-foreground max-w-xl mx-auto">
              All drinks available hot or iced. Locally sourced, sustainably crafted, served by students building their futures.
            </p>
          </div>
        </div>

        {/* Menu Content */}
        <div className="container pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {menuCategories.map((category, idx) => (
              <div key={idx} className="space-y-8">
                <h2 className="font-heading text-3xl text-white uppercase border-b border-white/10 pb-4 flex items-center gap-4">
                  <span className="text-primary text-4xl">0{idx + 1}.</span> {category.title}
                </h2>
                <div className="space-y-6">
                  {category.items.map((item, i) => (
                    <div key={i} className="group">
                      <div className="flex justify-between items-baseline mb-1">
                        <h3 className="font-heading text-xl text-gray-200 uppercase tracking-wide group-hover:text-primary transition-colors">
                          {item.name}
                        </h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="font-mono text-xs text-muted-foreground">{item.desc}</p>
                        <div className="flex-grow border-b border-dotted border-white/10 h-1" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Pricing & Service Info */}
          <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Signature Barista Service */}
            <div className="p-8 border border-white/10 bg-zinc-900/50">
              <h3 className="font-heading text-2xl text-primary uppercase mb-6">Signature Barista Service</h3>
              <div className="space-y-4 font-mono text-sm text-muted-foreground">
                <div>
                  <p className="text-primary font-bold mb-1">$8 per person</p>
                  <p>Full barista experience with our student team crafting each drink. Perfect for events where you want the café experience.</p>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <p className="text-primary font-bold mb-1">Add Iced Options</p>
                  <p>+$1.25 per person to offer hot and iced versions of all drinks</p>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <p className="text-primary font-bold mb-1">Custom Specialty Drinks</p>
                  <p>+$2 per person for unique custom drinks like chai, matcha, or event-specific creations</p>
                </div>
              </div>
            </div>

            {/* Drop-Off Catering */}
            <div className="p-8 border border-primary/50 bg-zinc-900/50">
              <h3 className="font-heading text-2xl text-primary uppercase mb-6">Drop-Off Catering</h3>
              <div className="space-y-4 font-mono text-sm text-muted-foreground">
                <div>
                  <p className="text-primary font-bold mb-1">$6 per person</p>
                  <p>Pre-made drinks delivered and set up. We handle setup and cleanup—you handle the event.</p>
                </div>
                <div className="border-t border-primary/30 pt-4">
                  <p className="text-primary font-bold mb-1">What's Included</p>
                  <ul className="list-disc list-inside space-y-1 text-xs">
                    <li>Pre-selected drink menu</li>
                    <li>100% compostable cups & lids</li>
                    <li>Setup and cleanup</li>
                    <li>Local ingredients throughout</li>
                  </ul>
                </div>
                <div className="border-t border-primary/30 pt-4">
                  <p className="text-primary font-bold mb-1">Add Iced Options</p>
                  <p>+$1.25 per person for hot and iced selections</p>
                </div>
              </div>
            </div>
          </div>

          {/* Key Features */}
          <div className="mt-16 p-8 border border-white/10 bg-zinc-900/50">
            <h3 className="font-heading text-2xl text-white uppercase mb-8">Why Choose Meza Café</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <p className="font-mono text-sm text-muted-foreground leading-relaxed">
                  <span className="text-primary font-bold">Local Sourcing:</span> Every ingredient from South Bend growers. Ethiopian coffee roasted fresh locally.
                </p>
              </div>
              <div>
                <p className="font-mono text-sm text-muted-foreground leading-relaxed">
                  <span className="text-primary font-bold">Sustainability:</span> 100% biodegradable cups, zero plastic lids, home-compostable materials. Every detail matters.
                </p>
              </div>
              <div>
                <p className="font-mono text-sm text-muted-foreground leading-relaxed">
                  <span className="text-primary font-bold">Student Impact:</span> Every drink is made by a student barista gaining real-world experience, mentorship, and building confidence.
                </p>
              </div>
            </div>
          </div>

          {/* Note */}
          <div className="mt-8 text-center font-mono text-xs text-muted-foreground">
            <p>*All drinks can be made iced. Minimum 10 guests for events.</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
