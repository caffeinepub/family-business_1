import { Briefcase, Wrench, Lightbulb, Shield, Clock, Star } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function Services() {
  const services = [
    {
      icon: Briefcase,
      title: 'Professional Consulting',
      description: 'Expert guidance tailored to your unique needs, backed by years of industry experience and family wisdom.'
    },
    {
      icon: Wrench,
      title: 'Custom Solutions',
      description: 'Personalized services designed specifically for your situation, ensuring the perfect fit every time.'
    },
    {
      icon: Lightbulb,
      title: 'Strategic Planning',
      description: 'Forward-thinking strategies that help you achieve your goals with confidence and clarity.'
    },
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: 'Rigorous standards and attention to detail that guarantee exceptional results you can trust.'
    },
    {
      icon: Clock,
      title: 'Timely Delivery',
      description: 'Reliable service that respects your schedule and delivers on our promises, every single time.'
    },
    {
      icon: Star,
      title: 'Premium Support',
      description: 'Ongoing assistance and care that extends beyond the initial service, building lasting partnerships.'
    }
  ];

  return (
    <section id="services" className="py-20 sm:py-28 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our Services
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
            We offer a comprehensive range of services, each delivered with the care and 
            attention that has defined our family business for generations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-elegant-lg transition-all duration-300 hover:-translate-y-1 border-border/50"
            >
              <CardHeader>
                <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-7 w-7 text-primary" />
                </div>
                <CardTitle className="font-serif text-xl">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
