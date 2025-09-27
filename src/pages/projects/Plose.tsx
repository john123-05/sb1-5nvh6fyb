import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, CheckCircle, Thermometer, Monitor, Globe } from 'lucide-react';
import { IMAGE_PATHS } from '../../utils/imageUtils';

const Plose: React.FC = () => {
  const gallery = [
    {
      src: IMAGE_PATHS.GALLERIES.PLOSE[0],
      alt: "Plose Mountain photo system camera installation"
    },
    {
      src: IMAGE_PATHS.GALLERIES.PLOSE[1],
      alt: "Plose Mountain photo kiosk and sales system"
    },
    {
      src: IMAGE_PATHS.GALLERIES.PLOSE[2],
      alt: "Plose Mountain camera system close-up"
    },
    {
      src: IMAGE_PATHS.GALLERIES.PLOSE[3],
      alt: "Plose Mountain Liftpictures system overview"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Camera className="h-16 w-16 text-orange-500" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Plose Mountain — winter attraction photo system
            </h1>
            <p className="text-xl lg:text-2xl text-gray-100 mb-8 max-w-4xl mx-auto">
              Comprehensive winter attraction photo system with heated enclosures, real-time processing pipeline, kiosk integration, and multilingual user interface.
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
              <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <Thermometer className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Heated Enclosures</h3>
              <p className="text-gray-600">
                Advanced heating systems maintain optimal operating temperatures for cameras and processing equipment in harsh winter conditions.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <Monitor className="h-8 w-8 text-gray-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Real-Time Pipeline</h3>
              <p className="text-gray-600">
                High-speed processing pipeline delivers instant photo availability with automated quality control and guest tagging.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <Globe className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Multilingual UI</h3>
              <p className="text-gray-600">
                Kiosk integration with multilingual interface serves international guests with intuitive photo access and purchase options.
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
              See the Plose Mountain photo system installation
            </p>
          </div>
          <div className="flex justify-center">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl">
              {gallery.map((image, index) => (
                <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg">
                  <div className="h-80 bg-gray-200">
                    <img 
                      src={image.src} 
                      alt={image.alt}
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        console.warn(`Plose gallery image ${index} failed to load`);
                        e.currentTarget.src = IMAGE_PATHS.FALLBACK;
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technical Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Mountain-Ready Technology
              </h2>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-600" />
                  <span className="text-lg text-gray-700">Heated camera and processing enclosures</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-600" />
                  <span className="text-lg text-gray-700">Real-time photo processing pipeline</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-600" />
                  <span className="text-lg text-gray-700">Integrated self-service kiosk system</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-600" />
                  <span className="text-lg text-gray-700">Multilingual user interface</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-600" />
                  <span className="text-lg text-gray-700">Weather-sealed components</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-600" />
                  <span className="text-lg text-gray-700">Remote monitoring and diagnostics</span>
                </div>
              </div>
            </div>
            <div className="bg-orange-500 rounded-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">System Specifications</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-bold mb-2">Operating Range</h4>
                  <p className="text-orange-100">-15°C to +35°C with active heating</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2">Processing Speed</h4>
                  <p className="text-orange-100">Sub-second photo processing and tagging</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2">Languages Supported</h4>
                  <p className="text-orange-100">German, Italian, English, and more</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2">Integration</h4>
                  <p className="text-orange-100">Seamless kiosk and web portal access</p>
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
            Ready for Your Mountain Photo System?
          </h2>
          <p className="text-xl mb-8">
            Get a custom quote for winter-ready photo systems designed for mountain attractions and extreme weather conditions.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              to="/contact"
              className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-all inline-flex items-center justify-center"
            >
              Get Mountain Quote
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/technology"
              className="border-2 border-white hover:bg-white hover:text-orange-600 font-bold py-4 px-8 rounded-lg text-lg transition-all inline-flex items-center justify-center"
            >
              View Technology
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
              "name": "Plose Mountain",
              "item": "/projects/plose"
            }
          ]
        })}
      </script>
    </div>
  );
};

export default Plose;