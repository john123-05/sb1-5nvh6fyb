import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, Settings, Monitor, CheckCircle, Users } from 'lucide-react';
import { IMAGE_PATHS } from '../../utils/imageUtils';

const PhotoPoint: React.FC = () => {
  const features = [
    "Remote trigger and preset controls",
    "Custom branded photo overlays",
    "Instant print or QR code delivery",
    "Group framing assistance",
    "Offline-capable operation",
    "Weather-resistant design"
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gray-800 text-white py-20 overflow-hidden">
        {/* Background Video */}
        <video 
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={IMAGE_PATHS.VIDEOS.PHOTOPOINT} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black opacity-40"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative text-center">
            <div className="flex justify-center mb-6">
              <Camera className="h-16 w-16 text-orange-600" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              PhotoPoint — monetize scenic moments
            </h1>
            <p className="text-xl lg:text-2xl text-gray-100 mb-8 max-w-4xl mx-auto">
              Fixed-location photo system with remote trigger, branded overlays, and instant delivery—perfect for scenic viewpoints, bridges, and observation decks.
            </p>
            <Link
              to="/contact"
              className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 inline-flex items-center"
            >
              Plan Your PhotoPoint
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
                Turn Views into Revenue
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                PhotoPoint transforms scenic locations into profitable photo opportunities with professional composition guidance and branded output.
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
              <h3 className="text-2xl font-bold mb-6">Perfect Locations</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Camera className="h-6 w-6 text-orange-300 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Observation Decks</h4>
                    <p className="text-orange-100">Capture memorable moments with scenic backdrops</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Settings className="h-6 w-6 text-orange-300 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Bridge Viewpoints</h4>
                    <p className="text-orange-100">Professional photos at iconic bridge locations</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Users className="h-6 w-6 text-orange-300 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Mountain Peaks</h4>
                    <p className="text-orange-100">High-altitude photo points with branded output</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Features */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Professional Photo Experience
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every PhotoPoint installation includes professional features for optimal guest experience and revenue generation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <Settings className="h-12 w-12 text-orange-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Remote Control</h3>
              <p className="text-gray-600">
                Remote trigger and preset controls for perfect composition and timing
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <Camera className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Branded Output</h3>
              <p className="text-gray-600">
                Custom branded overlays and professional photo presentation
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <Monitor className="h-12 w-12 text-orange-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Instant Delivery</h3>
              <p className="text-gray-600">
                Print or QR code delivery with offline-capable operation
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Demonstration */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              See PhotoPoint in Action
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Watch how our PhotoPoint system transforms scenic locations into profitable photo opportunities with professional composition and instant delivery.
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
                  poster={IMAGE_PATHS.PROJECTS.TITLIS}
                >
                  <source src={IMAGE_PATHS.VIDEOS.PHOTOPOINT} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              <p className="text-center text-gray-600 mt-4">
                PhotoPoint system demonstration and guest experience
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-orange-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Create Your PhotoPoint?
          </h2>
          <p className="text-xl mb-8">
            Transform your scenic location into a profitable photo opportunity with professional PhotoPoint installation.
          </p>
          <Link
            to="/contact"
            className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 inline-flex items-center"
          >
            Plan Your PhotoPoint
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          "name": "PhotoPoint",
          "brand": "Liftpictures",
          "description": "Scenic and fixed-location photo system with remote trigger and branded output",
          "areaServed": "Worldwide"
        })}
      </script>
    </div>
  );
};

export default PhotoPoint;