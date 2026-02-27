import { Award, Users, Heart, TrendingUp } from 'lucide-react';

export function CompanyOverview() {
  const highlights = [
    {
      icon: Award,
      title: 'Quality First',
      description: 'Committed to excellence in every project we undertake'
    },
    {
      icon: Users,
      title: 'Family Values',
      description: 'Treating every client like part of our extended family'
    },
    {
      icon: Heart,
      title: 'Personal Touch',
      description: 'Dedicated attention and care in all our services'
    },
    {
      icon: TrendingUp,
      title: 'Proven Results',
      description: 'Decades of satisfied customers and successful outcomes'
    }
  ];

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
            Welcome to Our Family
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
            For generations, we've been proud to serve our community with integrity, 
            dedication, and a commitment to excellence that only a family business can provide. 
            Our success is built on lasting relationships and unwavering quality.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="group bg-card rounded-lg p-8 shadow-elegant hover:shadow-elegant-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <highlight.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                {highlight.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
