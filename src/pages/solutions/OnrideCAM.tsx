import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, Cpu, Monitor, Shield, Zap, Cloud, CheckCircle } from 'lucide-react';
import { IMAGE_PATHS } from '../../utils/imageUtils';

const OnrideCAM: React.FC = () => {
  const specs = [
    { label: 'Speed sensors', icon: <Zap className="h-4 w-4" /> },
    { label: 'Professional flash', icon: <Camera className="h-4 w-4" /> },
    { label: 'IP-rated housings', icon: <Shield className="h-4 w-4" /> },
    { label: 'Industrial PC', icon: <Cpu className="h-4 w-4" /> },
    { label: 'Redundant storage', icon: <Cloud className="h-4 w-4" /> },
    { label: 'High-speed sync', icon: <Zap className="h-4 w-4" /> },
    { label: 'Automated QA', icon: <CheckCircle className="h-4 w-4" /> },
    { label: 'Analytics', icon: <Monitor className="h-4 w-4" /> },
    { label: 'Kiosk + Web Portal', icon: <Monitor className="h-4 w-4" /> },
  ];

  const features = [
    "Speed measurement sensors",
    "Professional flash systems",
    "Weather-resistant camera housings",
    "Industrial-grade processing systems",
    "Real-time photo processing",
    "Automated quality control",
    "Guest web portal access",
    "Revenue analytics dashboard",
    "Multi-camera angle support"
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gray-800 text-white py-20">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url("${IMAGE_PATHS.SOLUTIONS.ONRIDECAM_HERO}")` }}
        ></div>
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative text-center">
            <div className="flex justify-center mb-6">
              <Camera className="h-16 w-16 text-orange-600" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              OnrideCAM — sensor-based onride photo system
            </h1>
            <p className="text-xl lg:text-2xl text-gray-100 mb-8 max-w-4xl mx-auto">
              Speed sensors, professional flash, and robust cameras deliver precise capture on high-speed attractions.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {specs.map((spec, index) => (
                <div key={index} className="bg-orange-600 bg-opacity-90 rounded-full px-4 py-2 flex items-center space-x-2">
                  {spec.icon}
                  <span className="text-sm font-medium">{spec.label}</span>
                </div>
              ))}
            </div>
            <Link
              to="/contact"
              className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 inline-flex items-center"
            >
              Get a Quote
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Professional Sensor-Based Technology
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                OnrideCAM uses advanced speed sensors and professional flash systems to deliver perfect timing and illumination for high-speed attractions.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-orange-600 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-orange-600 rounded-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Perfect for Any Attraction</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-bold mb-2">Alpine Coasters</h4>
                  <p className="text-orange-100">Speed sensors capture perfect moments with weather-resistant housings</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2">Rollercoasters</h4>
                  <p className="text-orange-100">Professional flash and sensors for high-speed multi-camera capture</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2">Water Rides</h4>
                  <p className="text-orange-100">Waterproof sensors and flash for splash zones with bright illumination</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Technical Excellence
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every component is engineered for reliability in demanding theme park environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <Camera className="h-12 w-12 text-orange-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Camera Systems</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Up to 4K resolution capture</li>
                <li>• Professional flash synchronization</li>
                <li>• IP67/68 weather protection</li>
                <li>• Speed sensor integration</li>
              </ul>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md">
              <Cpu className="h-12 w-12 text-gray-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Processing Power</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Industrial-grade PCs</li>
                <li>• Real-time processing pipeline</li>
                <li>• Speed measurement processing</li>
                <li>• Redundant storage systems</li>
              </ul>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md">
              <Monitor className="h-12 w-12 text-orange-500 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Guest Experience</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Instant web portal access</li>
                <li>• Self-service kiosk integration</li>
                <li>• Social media sharing</li>
                <li>• Revenue analytics dashboard</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Video Demonstration */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Professional Onride Photography
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Watch our sensor-based systems capture perfect onride moments with precise timing and professional flash, delivering exceptional photo experiences.
            </p>
          </div>
          
          <div className="flex justify-center">
            <div className="w-full max-w-4xl">
              <div className="relative rounded-lg overflow-hidden shadow-2xl bg-gray-900">
                <video 
                  controls
                  preload="metadata"
                  width="100%"
                  height="auto"
                  className="w-full h-auto"
                  poster={IMAGE_PATHS.SOLUTIONS.ONRIDECAM_HERO}
                >
                  <source src={IMAGE_PATHS.VIDEOS.ONRIDECAM_MP4} type="video/mp4" />
                  <source src={IMAGE_PATHS.VIDEOS.ONRIDECAM_SETUP} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              <p className="text-center text-gray-600 mt-4">
                OnrideCAM system setup and installation demonstration
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Industries */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Perfect for These Industries
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link
              to="/industries#alpine-coasters"
              className="bg-neutral-50 hover:bg-orange-50 border border-gray-200 hover:border-orange-300 rounded-lg p-6 transition-all group"
            >
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-orange-600 mb-3">
                Alpine Coasters
              </h3>
              <p className="text-gray-600">
                Speed sensor systems perfect for alpine coaster installations with professional flash and weather protection.
              </p>
            </Link>
            <Link
              to="/industries#rollercoasters"
              className="bg-neutral-50 hover:bg-orange-50 border border-gray-200 hover:border-orange-300 rounded-lg p-6 transition-all group"
            >
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-orange-600 mb-3">
                Rollercoasters
              </h3>
              <p className="text-gray-600">
                Professional sensor systems with flash for high-speed multi-camera capture and automated processing.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-orange-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready for Professional OnrideCAM?
          </h2>
          <p className="text-xl mb-8">
            Get professional sensor-based photo systems with speed measurement and flash for your high-speed attractions.
          </p>
          <Link
            to="/contact"
            className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 inline-flex items-center"
          >
            Get OnrideCAM Quote
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          "name": "OnrideCAM",
          "brand": "Liftpictures",
          "description": "Automated onride photo system with sensor-free timing and real-time processing",
          "areaServed": "Worldwide"
        })}
      </script>
    </div>
  );
};

export default OnrideCAM;