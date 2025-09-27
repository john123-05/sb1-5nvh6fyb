import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Monitor, Cpu, Cloud, ArrowRight, CheckCircle, Settings, Users } from 'lucide-react';
import { IMAGE_PATHS } from '../utils/imageUtils';

const Solutions: React.FC = () => {
  const solutions = [
    {
      icon: <Camera className="h-12 w-12 text-orange-600" />,
      title: "Sensor-Based OnrideCAM",
      description: "Professional onride cameras with speed measurement and flash for precise capture on dynamic attractions.",
      features: [
        "Speed measurement sensors",
        "Professional flash systems",
        "Weather-resistant design",
        "High-speed synchronization"
      ]
    },
    {
      icon: <Cpu className="h-12 w-12 text-gray-600" />,
      title: "Self-Triggering PhotoPoints",
      description: "Guest-activated or motion-detection systems for scenic viewpoints and observation decks.",
      features: [
        "Guest push-button activation",
        "Motion detection options",
        "Branded photo overlays",
        "Instant print or QR delivery"
      ]
    },
    {
      icon: <Cloud className="h-12 w-12 text-orange-500" />,
      title: "Complete System Integration",
      description: "From capture to sale: processing software, kiosks, web portals, and revenue analytics.",
      features: [
        "Real-time processing",
        "Guest photo access portals",
        "Self-service kiosks",
        "Revenue analytics"
      ]
    }
  ];

  const techSpecs = [
    { label: "Sensor Systems", value: "Speed measurement" },
    { label: "Flash Systems", value: "Professional grade" },
    { label: "Storage Capacity", value: "Cloud & local options" },
    { label: "Self-Triggering", value: "Button & motion detection" },
    { label: "Processing", value: "Real-time image processing" },
    { label: "Support", value: "Technical support" }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gray-800 text-white py-20">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url("${IMAGE_PATHS.SOLUTIONS.PLOSE_CAMERA}")` }}
        ></div>
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Professional Photo & Video Systems
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
              Comprehensive attraction photo systems: sensor-based onride cameras with speed measurement, plus self-triggering PhotoPoints.
            </p>
            <Link
              to="/contact"
              className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 inline-flex items-center"
            >
              Contact Us
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Solutions Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Photo Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional systems for every attraction type - from high-speed rides to scenic viewpoints.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <div key={index} className="bg-neutral-50 rounded-lg p-8 hover:shadow-lg transition-shadow">
                <div className="text-center mb-6">
                  {solution.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                  {solution.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {solution.description}
                </p>
                <ul className="space-y-3">
                  {solution.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Professional Technology
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Advanced sensor-based systems for rides and self-triggering solutions for scenic locations.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {techSpecs.map((spec, index) => (
                  <div key={index} className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="text-sm font-medium text-gray-500 mb-1">
                      {spec.label}
                    </div>
                    <div className="text-lg font-bold text-orange-600">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-orange-600 rounded-lg p-8 text-white">
              <Monitor className="h-16 w-16 text-white mb-6" />
              <h3 className="text-2xl font-bold mb-4">
                Engineered for Attractions
              </h3>
              <p className="text-blue-100 mb-6">
                From high-speed sensor-based capture to guest-activated PhotoPoints - complete solutions for every attraction type.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Settings className="h-5 w-5 text-orange-300" />
                  <span>Speed sensors & professional flash</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="h-5 w-5 text-orange-300" />
                  <span>Self-triggering & motion detection</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-orange-300" />
                  <span>Weather-sealed & industrial grade</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Competitive Advantages */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Liftpictures Systems
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional photo systems engineered for reliability and profitability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Precision Capture</h3>
              <p className="text-gray-600">
                Speed sensors and flash systems for perfect timing on high-speed attractions.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Settings className="h-8 w-8 text-gray-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Guest Interaction</h3>
              <p className="text-gray-600">
                Self-triggering PhotoPoints for scenic locations and observation decks.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Complete Solutions</h3>
              <p className="text-gray-600">
                From capture to sale with kiosks, web portals, and revenue analytics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-orange-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready for Professional Photo Systems?
          </h2>
          <p className="text-xl mb-8">
            Get comprehensive photo & video solutions tailored to your attraction type.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              to="/contact"
              className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-all inline-flex items-center justify-center"
            >
              Contact Us
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/how-it-works"
              className="border-2 border-white hover:bg-white hover:text-orange-600 font-bold py-4 px-8 rounded-lg text-lg transition-all inline-flex items-center justify-center"
            >
              See How It Works
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Solutions;