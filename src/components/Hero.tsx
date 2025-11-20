import { ArrowRight, Wifi, Shield, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-bg.jpg';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-gradient-hero"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(28, 100, 242, 0.9), rgba(28, 100, 242, 0.7)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Professional
              <br />
              <span className="text-primary-lighter">Technology</span>
              <br />
              Solutions
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl">
              Empowering businesses and corporations with reliable, cutting-edge technology solutions that drive growth and efficiency.
            </p>
            
            {/* Service Icons */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-6 mb-8">
              <div className="flex items-center gap-2 text-white/90">
                <Wifi className="w-5 h-5" />
                <span className="font-medium">Fast Internet</span>
              </div>
              <div className="flex items-center gap-2 text-white/90">
                <Shield className="w-5 h-5" />
                <span className="font-medium">Secure Network</span>
              </div>
              <div className="flex items-center gap-2 text-white/90">
                <Phone className="w-5 h-5" />
                <span className="font-medium">Business Phone</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg" 
                className="bg-white text-primary hover:bg-white/90 shadow-button font-semibold"
              >
                Get Started Today
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-primary backdrop-blur-sm font-semibold shadow-lg"
              >
                Learn More
              </Button>
            </div>
          </div>

          {/* Right Content - Service Features */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center border border-white/20 animate-fade-in">
              <div className="text-2xl font-bold text-white mb-2">Reliable</div>
              <div className="text-white/80 font-medium">Network Solutions</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center border border-white/20 animate-fade-in">
              <div className="text-2xl font-bold text-white mb-2">Secure</div>
              <div className="text-white/80 font-medium">Business Systems</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center border border-white/20 animate-fade-in">
              <div className="text-2xl font-bold text-white mb-2">Expert</div>
              <div className="text-white/80 font-medium">Technical Support</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center border border-white/20 animate-fade-in">
              <div className="text-2xl font-bold text-white mb-2">Scalable</div>
              <div className="text-white/80 font-medium">Infrastructure</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;