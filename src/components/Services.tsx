import { 
  Wifi, 
  Phone, 
  Shield, 
  Camera, 
  Network, 
  Cloud,
  ArrowRight
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Services = () => {
  const services = [
    {
      icon: Wifi,
      title: 'Business Internet',
      description: 'High-speed, reliable internet connections designed specifically for business operations with guaranteed uptime and dedicated support.',
    },
    {
      icon: Phone,
      title: 'Business Phone Systems',
      description: 'Advanced VoIP and traditional phone solutions with features like call forwarding, conferencing, and seamless integration.',
    },
    {
      icon: Shield,
      title: 'Security Firewall Services',
      description: 'Comprehensive network security solutions to protect your business from cyber threats with 24/7 monitoring and threat detection.',
    },
    {
      icon: Camera,
      title: 'Security Cameras',
      description: 'Professional surveillance systems with high-definition cameras, remote monitoring, and cloud storage capabilities.',
    },
    {
      icon: Network,
      title: 'Network Management',
      description: 'Complete network infrastructure management including setup, maintenance, and optimization for peak performance.',
    },
    {
      icon: Cloud,
      title: 'Advanced Business Solutions',
      description: 'Custom technology solutions tailored to your specific business needs including cloud services and IT consulting.',
    },
  ];

  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Our Professional Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We provide comprehensive internet and technology solutions designed specifically for businesses and corporations. Our expert team ensures reliable, secure, and scalable solutions that grow with your business.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-card transition-all duration-300 hover:-translate-y-1 bg-gradient-card border-0 hover-scale animate-fade-in"
            >
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <service.icon className="w-6 h-6 text-primary group-hover:text-white" />
                </div>
                <CardTitle className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary-light shadow-button"
          >
            View All Services
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;