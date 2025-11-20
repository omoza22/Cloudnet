import { CheckCircle, Users, Award, Clock } from 'lucide-react';

const About = () => {
  const features = [
    'Proven track record with satisfied business clients',
    'High uptime guarantee across all our services',
    'Dedicated support team ready to assist',
    'Cutting-edge technology solutions and infrastructure',
    'Scalable solutions that grow with your business',
    'Comprehensive security and compliance standards'
  ];

  const achievements = [
    {
      icon: Users,
      title: 'Trusted',
      label: 'by Businesses'
    },
    {
      icon: Award,
      title: 'Excellence',
      label: 'in Service'
    },
    {
      icon: Clock,
      title: 'Reliable',
      label: 'Support'
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Trusted Technology Partner for
              <span className="text-primary"> Growing Businesses</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              CloudNet Solutions has been at the forefront of business technology services. We specialize in providing reliable, secure, and scalable internet and network solutions that empower businesses to operate efficiently and grow confidently.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our commitment to excellence, combined with our deep understanding of business needs, makes us the preferred choice for companies looking to leverage technology for competitive advantage.
            </p>

            {/* Features List */}
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Stats */}
          <div className="grid gap-8">
            {achievements.map((achievement, index) => (
              <div 
                key={index} 
                className="bg-gradient-card rounded-lg p-8 shadow-card hover:shadow-lg transition-all duration-300 hover-scale animate-fade-in"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                    <achievement.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary mb-1">
                      {achievement.title}
                    </div>
                    <div className="text-muted-foreground font-medium">
                      {achievement.label}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Mission Statement */}
            <div className="bg-primary/5 rounded-lg p-8 border border-primary/10">
              <h3 className="text-xl font-semibold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To deliver exceptional technology solutions that enable businesses to thrive in the digital age, backed by unparalleled support and a commitment to innovation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;