import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Monitor, CreditCard, Globe, CheckCircle, Users, Zap, Camera } from 'lucide-react';
import { IMAGE_PATHS } from '../../utils/imageUtils';

const SBKiosk: React.FC = () => {
  const features = [
    "Multi-language interface support",
    "Cashless payment ready",
    "Receipt and print options",
    "Queue-optimized layouts",
    "Touch-screen interface",
    "Social media integration"
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gray-800 text-white py-20 overflow-hidden">
        {/* Background Image instead of video for better performance */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url("https://gby0bq3c20.ufs.sh/f/wagZzwfyE4MU8N4AjG2lB4HgUeoEvXtL6TOwNPsGWydn8xhz")` }}
        ></div>
        <div className="absolute inset-0 bg-black opacity-40"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative text-center">
            <div className="flex justify-center mb-6">
              <Camera className="h-16 w-16 text-orange-600" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              SB-Kiosk — fast, intuitive self-service sales
            </h1>
            <p className="text-xl lg:text-2xl text-gray-100 mb-8 max-w-4xl mx-auto">
              Self-service photo sales terminal with multi-language support, cashless payments, and queue-optimized design for maximum throughput.
            </p>
            <Link
              to="/contact"
              className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 inline-flex items-center"
            >
              Request Demo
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
                Streamlined Guest Experience
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                SB-Kiosk delivers fast, intuitive photo purchasing with features designed to minimize queue times and maximize conversion rates.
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
              <h3 className="text-2xl font-bold mb-6">Optimized for High Traffic</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Zap className="h-6 w-6 text-orange-300 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Fast Transactions</h4>
                    <p className="text-orange-100">Queue-optimized interface reduces transaction time</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Globe className="h-6 w-6 text-orange-300 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Multi-Language</h4>
                    <p className="text-orange-100">Serve international guests in their preferred language</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CreditCard className="h-6 w-6 text-orange-300 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Cashless Ready</h4>
                    <p className="text-orange-100">Accept all major payment methods and contactless payments</p>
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
              Built for Theme Park Operations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every SB-Kiosk is designed for high-volume guest traffic with robust hardware and intuitive software.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <Users className="h-12 w-12 text-orange-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">User Experience</h3>
              <p className="text-gray-600">
                Intuitive touch interface designed for guests of all ages and technical abilities
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <CreditCard className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Payment Options</h3>
              <p className="text-gray-600">
                Support for credit cards, contactless payments, and mobile payment systems
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <Monitor className="h-12 w-12 text-orange-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Output Options</h3>
              <p className="text-gray-600">
                Print receipts, photo prints, or provide QR codes for digital download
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
              See SB-Kiosk in Operation
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Watch how our self-service kiosk streamlines photo sales with fast transactions and intuitive user experience.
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
                    poster={IMAGE_PATHS.VIDEOS.SB_KIOSK_POSTER}
                >
                    <source src={IMAGE_PATHS.VIDEOS.SB_KIOSK} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              <p className="text-center text-gray-600 mt-4">
                SB-Kiosk demonstration showing guest interaction and purchase flow
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-orange-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Streamline Your Photo Sales?
          </h2>
          <p className="text-xl mb-8">
            See how SB-Kiosk can reduce queue times and increase photo sales conversion at your attraction.
          </p>
          <Link
            to="/contact"
            className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 inline-flex items-center"
          >
            Request SB-Kiosk Demo
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          "name": "SB-Kiosk",
          "brand": "Liftpictures",
          "description": "Self-service photo sales terminal with multi-language support and cashless payments",
          "areaServed": "Worldwide"
        })}
      </script>
    </div>
  );
};

export default SBKiosk;