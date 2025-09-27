import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Camera, MapPin, Users, DollarSign } from 'lucide-react';
import SEO from '../../components/SEO';

const DesigningProfitablePhotoPoint: React.FC = () => {
  return (
    <div>
      <SEO 
        title="Designing a profitable scenic PhotoPoint | Liftpictures"
        description="Learn how to design and monetize scenic PhotoPoint installations: placement, branding, composition, throughput, and return on investment."
      />
      
      {/* Header */}
      <section className="bg-gray-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            to="/resources" 
            className="inline-flex items-center text-orange-400 hover:text-orange-300 mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Resources
          </Link>
          <div className="flex items-center space-x-4 mb-6">
            <Camera className="h-12 w-12 text-orange-500" />
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Designing a profitable scenic PhotoPoint
              </h1>
              <p className="text-gray-300">6 min read</p>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg prose-gray max-w-none">
          
          {/* Introduction */}
          <div className="bg-orange-50 rounded-lg p-6 mb-8">
            <p className="text-lg text-gray-800 mb-0">
              PhotoPoint systems (fixed scenic camera at lookout, bridge, platform) are ideal to monetize postcards-level views. The key is choosing location, framing, and process to maximize throughput and sales.
            </p>
          </div>

          {/* Choosing the right location */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <MapPin className="h-8 w-8 text-orange-600 mr-3" />
              Choosing the right location
            </h2>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-3"></div>
                <div>
                  <strong>High foot traffic, natural pause points</strong> (view decks, bridge)
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-3"></div>
                <div>
                  <strong>Avoid glare/backlight issues</strong> - consider sun position throughout the day
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-3"></div>
                <div>
                  <strong>Clear view, predictable movement</strong> patterns for consistent framing
                </div>
              </li>
            </ul>
          </section>

          {/* Composition & framing */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <Camera className="h-8 w-8 text-gray-600 mr-3" />
              Composition & framing
            </h2>
            <div className="bg-gray-50 rounded-lg p-6">
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-gray-600 rounded-full mt-3"></div>
                  <div>
                    <strong>Use fixed framing guides</strong> (overlay, lines) to help guests position
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-gray-600 rounded-full mt-3"></div>
                  <div>
                    <strong>Branded overlays, season frames, park logo</strong> for memorable keepsakes
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-gray-600 rounded-full mt-3"></div>
                  <div>
                    <strong>Zoom control</strong> so distant and near groups fit well
                  </div>
                </li>
              </ul>
            </div>
          </section>

          {/* Throughput & capacity */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <Users className="h-8 w-8 text-orange-500 mr-3" />
              Throughput & capacity
            </h2>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-3"></div>
                <div>
                  <strong>Use multiple resolutions</strong> / JPEG + WebP variants for fast processing
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-3"></div>
                <div>
                  <strong>Have fast kiosk or QR code access</strong> to avoid bottlenecks
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-3"></div>
                <div>
                  <strong>Batch processing:</strong> group multiple visitors for efficiency
                </div>
              </li>
            </ul>
          </section>

          {/* Pricing & packaging */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <DollarSign className="h-8 w-8 text-green-600 mr-3" />
              Pricing & packaging
            </h2>
            <div className="bg-green-50 rounded-lg p-6">
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-3"></div>
                  <div>
                    <strong>Offer "bridge-only" prints</strong> + add-on digital + social sharing
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-3"></div>
                  <div>
                    <strong>Bundled options</strong> (e.g. souvenir + ride photo)
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-3"></div>
                  <div>
                    <strong>Limited-time discounts</strong> or seasonal frames
                  </div>
                </li>
              </ul>
            </div>
          </section>

          {/* Case insight */}
          <section className="mb-12 bg-blue-50 rounded-lg p-8">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">Case insight</h2>
            <p className="text-blue-800 text-lg">
              Liftpictures mentions that in one installation they capture "360 pieces/hour fully automatic 'in the box'" - demonstrating the high throughput potential of well-designed systems.
            </p>
          </section>

          {/* Conclusion */}
          <section className="bg-orange-600 text-white rounded-lg p-8">
            <h2 className="text-3xl font-bold mb-4">Conclusion</h2>
            <p className="text-orange-100 text-lg">
              A well-placed, well-configured PhotoPoint can be extremely profitable with minimal labor—if you manage throughput, framing, and guest convenience well.
            </p>
          </section>

        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-neutral-50 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to design your PhotoPoint?
          </h3>
          <p className="text-gray-600 mb-6">
            Get expert guidance on profitable scenic photo installations.
          </p>
          <Link
            to="/contact"
            className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
          >
            Plan PhotoPoint
          </Link>
        </div>
      </article>
    </div>
  );
};

export default DesigningProfitablePhotoPoint;