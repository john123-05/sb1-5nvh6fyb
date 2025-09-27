import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Monitor, Globe, CreditCard, Zap } from 'lucide-react';
import SEO from '../../components/SEO';

const KioskUX: React.FC = () => {
  return (
    <div>
      <SEO 
        title="Kiosk UX: faster queues, higher conversion | Liftpictures"
        description="Optimize your photo kiosk UX: layout, language options, payment flows, preview design to reduce queue times and increase sales."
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
            <Monitor className="h-12 w-12 text-gray-400" />
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Kiosk UX: faster queues, higher conversion
              </h1>
              <p className="text-gray-300">4 min read</p>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg prose-gray max-w-none">
          
          {/* Introduction */}
          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <p className="text-lg text-gray-800 mb-0">
              After capturing the photo, the kiosk is where guests decide to buy. Slow, confusing kiosks kill sales. A fast, intuitive UX can boost conversion significantly.
            </p>
          </div>

          {/* Layout & navigation */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <Monitor className="h-8 w-8 text-orange-600 mr-3" />
              Layout & navigation
            </h2>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-3"></div>
                <div>
                  <strong>Large thumbnails, swipe gestures</strong> for easy browsing
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-3"></div>
                <div>
                  <strong>Group preview + single preview</strong> for different viewing needs
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-3"></div>
                <div>
                  <strong>Clear "buy / cancel" buttons</strong> — don't hide functions
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-3"></div>
                <div>
                  <strong>Use smart defaults</strong> (full package selected)
                </div>
              </li>
            </ul>
          </section>

          {/* Language & localization */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <Globe className="h-8 w-8 text-gray-600 mr-3" />
              Language & localization
            </h2>
            <div className="bg-gray-50 rounded-lg p-6">
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-gray-600 rounded-full mt-3"></div>
                  <div>
                    <strong>Multi-language support from first screen</strong> - no buried settings
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-gray-600 rounded-full mt-3"></div>
                  <div>
                    <strong>Local currency, localized formatting</strong> for familiar experience
                  </div>
                </li>
              </ul>
            </div>
          </section>

          {/* Payment & speed */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <CreditCard className="h-8 w-8 text-orange-500 mr-3" />
              Payment & speed
            </h2>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-3"></div>
                <div>
                  <strong>Support tap / card / mobile payment</strong> - multiple options
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-3"></div>
                <div>
                  <strong>Minimal steps (3-4 max)</strong> from photo to purchase
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-3"></div>
                <div>
                  <strong>Avoid forced registration bars</strong> - optional account creation only
                </div>
              </li>
            </ul>
          </section>

          {/* Processing feedback */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <Zap className="h-8 w-8 text-green-600 mr-3" />
              Processing feedback
            </h2>
            <div className="bg-green-50 rounded-lg p-6">
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-3"></div>
                  <div>
                    <strong>Use loading animations</strong> but minimal wait times
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-3"></div>
                  <div>
                    <strong>Show progress bar</strong> (e.g. "processing image…")
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-3"></div>
                  <div>
                    <strong>Preload next thumbnails</strong> while one displayed
                  </div>
                </li>
              </ul>
            </div>
          </section>

          {/* Boosting conversion */}
          <section className="mb-12 bg-blue-50 rounded-lg p-8">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">Boosting conversion</h2>
            <ul className="space-y-4 text-blue-800">
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-3"></div>
                <div>
                  <strong>Show upsell suggestions</strong> (print + digital bundles)
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-3"></div>
                <div>
                  <strong>Highlight "top seller" option</strong> with clear visual cues
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-3"></div>
                <div>
                  <strong>Show small badge</strong> "Loved by guests" or "Fast checkout"
                </div>
              </li>
            </ul>
          </section>

          {/* Conclusion */}
          <section className="bg-gray-600 text-white rounded-lg p-8">
            <h2 className="text-3xl font-bold mb-4">Conclusion</h2>
            <p className="text-gray-100 text-lg">
              A well-designed kiosk UX reduces friction and makes the sale nearly automatic.
            </p>
          </section>

        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-neutral-50 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to optimize your kiosk experience?
          </h3>
          <p className="text-gray-600 mb-6">
            Learn how SB-Kiosk delivers fast, intuitive photo sales.
          </p>
          <Link
            to="/solutions/sb-kiosk"
            className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
          >
            Explore SB-Kiosk
          </Link>
        </div>
      </article>
    </div>
  );
};

export default KioskUX;