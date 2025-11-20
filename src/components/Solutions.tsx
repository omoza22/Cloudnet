import { 
  Building2, 
  Stethoscope, 
  GraduationCap, 
  Store, 
  Briefcase, 
  Factory 
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Solutions = () => {
  const industries = [
    {
      icon: Building2,
      title: 'Corporate Offices',
      description: 'Comprehensive technology infrastructure for enterprise-level operations with scalable solutions.',
      features: ['Enterprise Internet', 'VoIP Systems', 'Network Security', 'Cloud Solutions']
    },
    {
      icon: Stethoscope,
      title: 'Healthcare Facilities',
      description: 'HIPAA-compliant technology solutions ensuring secure patient data and reliable communications.',
      features: ['Secure Networks', 'Data Protection', 'Telehealth Support', 'Backup Systems']
    },
    {
      icon: GraduationCap,
      title: 'Educational Institutions',
      description: 'Robust internet and network solutions supporting modern learning environments and administration.',
      features: ['High-Speed Internet', 'WiFi Management', 'Security Systems', 'Distance Learning']
    },
    {
      icon: Store,
      title: 'Retail Businesses',
      description: 'Point-of-sale systems, inventory management, and customer connectivity solutions.',
      features: ['POS Integration', 'Customer WiFi', 'Security Cameras', 'Payment Processing']
    },
    {
      icon: Briefcase,
      title: 'Professional Services',
      description: 'Tailored solutions for law firms, accounting practices, and consulting businesses.',
      features: ['Secure Communications', 'Document Management', 'Video Conferencing', 'Client Portals']
    },
    {
      icon: Factory,
      title: 'Manufacturing',
      description: 'Industrial-grade networking and automation solutions for manufacturing environments.',
      features: ['Industrial Networks', 'IoT Connectivity', 'Monitoring Systems', 'Automation Support']
    }
  ];

  return (
    <section id="solutions" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Industry-Specific Solutions
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We understand that every industry has unique technology requirements. Our specialized solutions are designed to meet the specific needs of various business sectors.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-card transition-all duration-300 hover:-translate-y-1 bg-gradient-card border-0 hover-scale animate-fade-in"
            >
              <CardHeader>
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <industry.icon className="w-7 h-7 text-primary group-hover:text-white" />
                </div>
                <CardTitle className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {industry.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {industry.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <h4 className="font-medium text-foreground mb-3">Key Features:</h4>
                  <ul className="space-y-1">
                    {industry.features.map((feature, featureIndex) => (
                      <li 
                        key={featureIndex} 
                        className="text-sm text-muted-foreground flex items-center gap-2"
                      >
                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-hero rounded-2xl p-8 lg:p-12 text-white">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              Ready to Transform Your Business Technology?
            </h3>
            <p className="text-lg text-white/90 mb-6 max-w-2xl mx-auto">
              Let our experts assess your needs and design a customized solution that drives your business forward.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary hover:bg-white/90 px-8 py-3 rounded-lg font-semibold transition-colors shadow-button">
                Contact Us Today
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;