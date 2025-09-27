import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, DollarSign, Users, TrendingUp, Camera } from 'lucide-react';
import SEO from '../../components/SEO';

const AutomatedRidePhotos: React.FC = () => {
  return (
    <div>
      <SEO 
        title="How automated ride photos increase guest spending | Liftpictures"
        description="Discover how fully automated onride photo systems can boost per-guest revenue through pricing, bundles, and instant access."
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
            <DollarSign className="h-12 w-12 text-orange-600" />
            <div>
              <h1 className="text-4xl font-bold mb-2">
                How automated ride photos increase guest spending
              </h1>
              <p className="text-gray-300">5 min read</p>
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
              Automated ride photo systems let attractions capture guests at the most thrilling moment and deliver quality images instantly. Instead of relying on staff-operated cameras or manual stations, sensor-free systems remove overhead and make it seamless.
            </p>
          </div>

          {/* Why guests purchase more */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <Users className="h-8 w-8 text-orange-600 mr-3" />
              Why guests purchase more
            </h2>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-3"></div>
                <div>
                  <strong>Impulse buy:</strong> Guests see their photo immediately, emotional reaction leads to quick purchase.
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-3"></div>
                <div>
                  <strong>Bundling + upsells:</strong> Offer digital-only, print, or social media packages.
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-3"></div>
                <div>
                  <strong>Social sharing:</strong> Branded overlays with the park logo encourage sharing, free exposure + perceived value.
                </div>
              </li>
            </ul>
          </section>

          {/* Operator benefits */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <TrendingUp className="h-8 w-8 text-gray-600 mr-3" />
              Operator benefits
            </h2>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-gray-600 rounded-full mt-3"></div>
                <div>
                  <strong>Reduced labor</strong> – no photographers to staff the track.
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-gray-600 rounded-full mt-3"></div>
                <div>
                  <strong>Higher per-cap revenue</strong> with minimal maintenance.
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-gray-600 rounded-full mt-3"></div>
                <div>
                  <strong>Analytics</strong> on what sells best (time of day, ride type).
                </div>
              </li>
            </ul>
          </section>

          {/* Case in point */}
          <section className="mb-12 bg-neutral-50 rounded-lg p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Case in point</h2>
            <p className="text-gray-700 mb-4">
              Liftpictures reports installations at alpine coasters, water rides, mountain attractions and zip lines. On liftpictures systems work on cable cars, summer/winter toboggan runs, roller coasters and wild river rides.
            </p>
          </section>

          {/* Tips to maximize revenue */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <Camera className="h-8 w-8 text-orange-500 mr-3" />
              Tips to maximize revenue per guest
            </h2>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-3"></div>
                <div>Show high-resolution preview at kiosk immediately</div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-3"></div>
                <div>Use upsell prompts (digital + print)</div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-3"></div>
                <div>Promote sharing (QR codes, social integration)</div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-3"></div>
                <div>Limited-time discount (e.g. bundle with print)</div>
              </li>
            </ul>
          </section>

          {/* Conclusion */}
          <section className="bg-orange-600 text-white rounded-lg p-8">
            <h2 className="text-3xl font-bold mb-4">Conclusion</h2>
            <p className="text-orange-100 text-lg">
              When the capture, processing, and delivery is seamless, guest purchase rates climb. A well-deployed system like those from Liftpictures helps attractions monetize guest emotions—not just the ride itself.
            </p>
          </section>

        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-neutral-50 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to boost your photo revenue?
          </h3>
          <p className="text-gray-600 mb-6">
            Learn how automated photo systems can increase your per-guest spending.
          </p>
          <Link
            to="/contact"
            className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
          >
            Get a Quote
          </Link>
        </div>
      </article>
    </div>
  );
};

export default AutomatedRidePhotos;