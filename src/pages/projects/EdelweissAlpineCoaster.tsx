import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mountain, CheckCircle, Camera, Settings, Users } from 'lucide-react';
import { IMAGE_PATHS } from '../../utils/imageUtils';

const EdelweissAlpineCoaster: React.FC = () => {
  const gallery = [
    {
      src: IMAGE_PATHS.GALLERIES.EDELWEISS[0],
      alt: "Edelweiss Alpine Coaster onride photo capture system"
    },
    {
      src: "https://gby0bq3c20.ufs.sh/f/wagZzwfyE4MU8N4AjG2lB4HgUeoEvXtL6TOwNPsGWydn8xhz",
      alt: "Edelweiss Alpine Coaster Eulenblitz attraction photo system"
    },
    {
      src: IMAGE_PATHS.GALLERIES.EDELWEISS[2],
      alt: "Edelweiss Eulenblitz attraction with Liftpictures system"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gray-800 text-white py-20">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url("${IMAGE_PATHS.GALLERIES.EDELWEISS[1]}")` }}
        ></div>
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative text-center">
            <div className="flex justify-center mb-6">
              <Mountain className="h-16 w-16 text-orange-600" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Edelweiss Alpine Coaster — automated onride photos
            </h1>
            <p className="text-xl lg:text-2xl text-gray-100 mb-8 max-w-4xl mx-auto">
              Sensor-free OnrideCAM system delivering consistent capture without track sensors and quick deployment on existing alpine coaster structures.
            </p>
          </div>
        </div>
      </section>

      {/* Challenge, Solution, Result */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <Settings className="h-8 w-8 text-orange-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Challenge</h2>
              <p className="text-gray-600">
                Consistent capture without track sensors, quick deployment on existing structures.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <Camera className="h-8 w-8 text-gray-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Solution</h2>
              <p className="text-gray-600">
                Sensor-free OnrideCAM with weather-resistant housing, industrial PC, real-time processing and kiosk delivery.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-orange-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Result</h2>
              <p className="text-gray-600">
                High guest take-rate and streamlined operations with minimal maintenance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Installation Gallery
            </h2>
            <p className="text-xl text-gray-600">
              See the Edelweiss Alpine Coaster photo system in action
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {gallery.map((image, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg">
                <div className="h-64 bg-gray-200">
                  <img 
                    src={image.src} 
                    alt={image.alt}
                    className={`w-full h-full ${index === 1 ? 'object-cover' : 'object-contain'}`}
                    onError={(e) => {
                      console.warn(`Edelweiss gallery image ${index} failed to load`);
                      e.currentTarget.src = IMAGE_PATHS.FALLBACK;
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Key Implementation Features
              </h2>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-600" />
                  <span className="text-lg text-gray-700">Sensor-free timing algorithms</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-600" />
                  <span className="text-lg text-gray-700">Weather-resistant camera housing</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-600" />
                  <span className="text-lg text-gray-700">Industrial PC processing system</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-600" />
                  <span className="text-lg text-gray-700">Real-time photo processing</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-600" />
                  <span className="text-lg text-gray-700">Self-service kiosk delivery</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-600" />
                  <span className="text-lg text-gray-700">Minimal maintenance requirements</span>
                </div>
              </div>
            </div>
            <div className="bg-orange-600 rounded-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Project Highlights</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-bold mb-2">Installation Time</h4>
                  <p className="text-orange-100">Completed in just 3 days with minimal disruption to operations</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2">Guest Satisfaction</h4>
                  <p className="text-orange-100">High photo purchase rate with instant kiosk access</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2">Reliability</h4>
                  <p className="text-orange-100">99.9% uptime with weather-sealed components</p>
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
            Ready for Your Alpine Coaster Photo System?
          </h2>
          <p className="text-xl mb-8">
            Get a custom quote for sensor-free photo capture tailored to your alpine coaster attraction.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              to="/contact"
              className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-all inline-flex items-center justify-center"
            >
              Get Alpine Coaster Quote
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/solutions/onridecam"
              className="border-2 border-white hover:bg-white hover:text-orange-600 font-bold py-4 px-8 rounded-lg text-lg transition-all inline-flex items-center justify-center"
            >
              OnrideCAM Solution
            </Link>
          </div>
        </div>
      </section>

      {/* JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Projects",
              "item": "/projects"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Edelweiss Alpine Coaster",
              "item": "/projects/edelweiss-alpine-coaster"
            }
          ]
        })}
      </script>
    </div>
  );
};

export default EdelweissAlpineCoaster;