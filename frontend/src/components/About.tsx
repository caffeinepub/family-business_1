import { Quote } from 'lucide-react';

export function About() {
  const values = [
    {
      title: 'Integrity',
      description: 'We conduct business with honesty and transparency, building trust with every interaction.'
    },
    {
      title: 'Excellence',
      description: 'We strive for the highest standards in everything we do, never settling for less than our best.'
    },
    {
      title: 'Community',
      description: 'We believe in giving back and supporting the communities that have supported us.'
    },
    {
      title: 'Innovation',
      description: 'We honor tradition while embracing new ideas that help us serve you better.'
    }
  ];

  return (
    <section id="about" className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
              Our Story
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              A legacy built on trust, dedication, and the timeless values that only a family business can provide.
            </p>
          </div>

          {/* Story Section */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
            <div className="space-y-6">
              <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-lg">
                <Quote className="h-8 w-8 text-primary mb-4" />
                <p className="text-lg text-foreground/90 leading-relaxed italic">
                  "What started as a small family venture has grown into a trusted name in our community. 
                  Through every challenge and triumph, we've remained committed to the values that our 
                  founders instilled from day one."
                </p>
              </div>
              <p className="text-base text-muted-foreground leading-relaxed">
                Our journey began with a simple belief: that quality work and genuine care for people 
                would always stand the test of time. Today, we continue that tradition, serving our 
                clients with the same dedication and personal attention that has been our hallmark 
                for generations.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                As a family-owned business, we understand the importance of relationships, trust, and 
                delivering on our promises. Every member of our team shares these values, ensuring that 
                when you work with us, you're not just getting a service—you're becoming part of our 
                extended family.
              </p>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg shadow-elegant-lg overflow-hidden">
                <div className="w-full h-full flex items-center justify-center text-muted-foreground/30">
                  <div className="text-center p-8">
                    <Users className="h-24 w-24 mx-auto mb-4" />
                    <p className="text-sm font-medium">Family Photo Placeholder</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-lg -z-10" />
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/20 rounded-lg -z-10" />
            </div>
          </div>

          {/* Values Section */}
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-foreground text-center mb-12">
              Our Core Values
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-card rounded-lg p-6 shadow-elegant hover:shadow-elegant-lg transition-all duration-300 border border-border/50"
                >
                  <div className="w-12 h-1 bg-primary rounded-full mb-4" />
                  <h4 className="font-serif text-xl font-semibold text-foreground mb-3">
                    {value.title}
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Users({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
