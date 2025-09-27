import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Snowflake, CheckCircle, Camera, Monitor, Thermometer } from 'lucide-react';
import { IMAGE_PATHS } from '../../utils/imageUtils';

const TitlisCliffWalk: React.FC = () => {
  const gallery = [
    {
      src: IMAGE_PATHS.GALLERIES.TITLIS[0],
      alt: "Titlis Cliff Walk scenic photo point installation"
    },
    {
      src: 'https://gby0bq3c20.ufs.sh/f/wagZzwfyE4MUvsoot29iHV8B17fc9aYGsXWSrEDo4dxmtZLu',
      alt: "Titlis photo system in mountain environment"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gray-800 text-white py-20">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url("https://gby0bq3c20.ufs.sh/f/wagZzwfyE4MUvsoot29iHV8B17fc9aYGsXWSrEDo4dxmtZLu")` }}
        ></div>
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative text-center">
            <div className="flex justify-center mb-6">
              <Snowflake className="h-16 w-16 text-gray-400" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Titlis Cliff Walk — scenic photo point at altitude
            </h1>
            <p className="text-xl lg:text-2xl text-gray-100 mb-8 max-w-4xl mx-auto">
              Winter-ready PhotoPoint system with heated housings, branded output, instant code/print delivery, and remote monitoring for high-altitude operation.
            </p>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Project Highlights
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <Thermometer className="h-8 w-8 text-gray-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Winter-Ready Housings</h3>
              <p className="text-gray-600">
                Heated enclosures and low-temperature components ensure reliable operation in extreme alpine conditions.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <Camera className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Branded Output</h3>
              <p className="text-gray-600">
                Custom branded photo overlays and instant print/QR code delivery for memorable guest experiences.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <Monitor className="h-8 w-8 text-gray-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Remote Monitoring</h3>
              <p className="text-gray-600">
                24/7 remote system monitoring and diagnostics ensure continuous operation at high altitude.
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
              See the Titlis Cliff Walk photo system installation
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {gallery.map((image, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg">
                <div className="h-80 bg-gray-200">
                  <img 
                    src={image.src} 
                    alt={image.alt}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      console.warn(`Titlis gallery image ${index} failed to load`);
                      e.currentTarget.src = IMAGE_PATHS.FALLBACK;
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                High-Altitude Engineering
              </h2>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-600" />
                  <span className="text-lg text-gray-700">Heated camera housings for sub-zero operation</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-600" />
                  <span className="text-lg text-gray-700">UV-resistant components for high-altitude sun exposure</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-600" />
                  <span className="text-lg text-gray-700">Wind-resistant mounting systems</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-600" />
                  <span className="text-lg text-gray-700">Remote diagnostic capabilities</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-600" />
                  <span className="text-lg text-gray-700">Instant print and QR code delivery</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-600" />
                  <span className="text-lg text-gray-700">Custom branded photo overlays</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-600 rounded-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Extreme Environment Performance</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-bold mb-2">Operating Temperature</h4>
                  <p className="text-gray-300">-20°C to +40°C with heated housings</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2">Altitude</h4>
                  <p className="text-gray-300">Tested and certified for 3,000m+ operation</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2">Weather Protection</h4>
                  <p className="text-gray-300">IP68 rating for snow, rain, and wind resistance</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2">Uptime</h4>
                  <p className="text-gray-300">99.8% availability with remote monitoring</p>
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
            Ready to Plan Your PhotoPoint Installation?
          </h2>
          <p className="text-xl mb-8">
            Get a custom quote for scenic photo points designed for your mountain environment and guest experience.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              to="/contact"
              className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-all inline-flex items-center justify-center"
            >
              Plan a PhotoPoint
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/solutions/photopoint"
              className="border-2 border-white hover:bg-white hover:text-orange-600 font-bold py-4 px-8 rounded-lg text-lg transition-all inline-flex items-center justify-center"
            >
              PhotoPoint Solution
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
              "name": "Titlis Cliff Walk",
              "item": "/projects/titlis-cliff-walk"
            }
          ]
        })}
      </script>
    </div>
  );
};

export default TitlisCliffWalk;