import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, Settings, Monitor, CheckCircle } from 'lucide-react';

const EASYcam: React.FC = () => {
  const features = [
    "Single-camera compact design",
    "Quick mounting system",
    "Optional kiosk integration",
    "Remote support capabilities",
    "Cost-effective solution",
    "Easy operation and maintenance"
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Camera className="h-16 w-16 text-orange-600" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              EASYcam — compact system for smaller rides
            </h1>
            <p className="text-xl lg:text-2xl text-gray-100 mb-8 max-w-4xl mx-auto">
              Perfect photo solution for smaller attractions with single-camera kit, quick mount installation, and optional kiosk integration.
            </p>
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

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Compact Solution, Big Results
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                EASYcam delivers professional photo capture for smaller attractions without the complexity of larger systems.
              </p>
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-orange-600 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-orange-600 rounded-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Key Benefits</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Settings className="h-6 w-6 text-orange-300 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Quick Installation</h4>
                    <p className="text-orange-100">Single-camera setup reduces installation time and complexity</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Monitor className="h-6 w-6 text-orange-300 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Optional Kiosk</h4>
                    <p className="text-orange-100">Add self-service photo sales when ready</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Camera className="h-6 w-6 text-orange-300 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Remote Support</h4>
                    <p className="text-orange-100">Full technical support and monitoring capabilities</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-orange-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Perfect for Your Smaller Attraction?
          </h2>
          <p className="text-xl mb-8">
            Get a custom quote for EASYcam and see how it can enhance your guest experience.
          </p>
          <Link
            to="/contact"
            className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 inline-flex items-center"
          >
            Get EASYcam Quote
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default EASYcam;