import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Wrench, Zap, Wifi, Users, CheckCircle } from 'lucide-react';
import SEO from '../../components/SEO';

const PreparingAttractionInstall: React.FC = () => {
  return (
    <div>
      <SEO 
        title="Preparing your attraction for a photo system install | Liftpictures"
        description="Technical overview: cabling, mounting points, network requirements and staff training for integrating an onride photo system."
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
            <Wrench className="h-12 w-12 text-orange-600" />
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Preparing your attraction for a photo system install
              </h1>
              <p className="text-gray-300">8 min read</p>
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
              Installing an automated photo system requires more than just camera mounting. Planning infrastructure, mounting, network, and staff training ensure a smooth rollout and minimal downtime.
            </p>
          </div>

          {/* Cabling & power */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <Zap className="h-8 w-8 text-orange-600 mr-3" />
              Cabling & power
            </h2>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-3"></div>
                <div>
                  <strong>Provide power at camera and kiosk points</strong> (specs: 24V DC or standard AC)
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-3"></div>
                <div>
                  <strong>Use shielded Ethernet or fiber</strong> if runs &gt;100m for reliable data transmission
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-3"></div>
                <div>
                  <strong>Plan conduit / raceways</strong> for maintenance access and future upgrades
                </div>
              </li>
            </ul>
          </section>

          {/* Mounting & structural support */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <Wrench className="h-8 w-8 text-gray-600 mr-3" />
              Mounting & structural support
            </h2>
            <div className="bg-gray-50 rounded-lg p-6">
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-gray-600 rounded-full mt-3"></div>
                  <div>
                    <strong>Camera mounting points</strong> with vibration damping for clear images
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-gray-600 rounded-full mt-3"></div>
                  <div>
                    <strong>Weather enclosures</strong> (heated, sealed) for year-round operation
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-gray-600 rounded-full mt-3"></div>
                  <div>
                    <strong>Safe access for maintenance</strong> - platforms, ladders, walkways
                  </div>
                </li>
              </ul>
            </div>
          </section>

          {/* Network & data */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <Wifi className="h-8 w-8 text-orange-500 mr-3" />
              Network & data
            </h2>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-3"></div>
                <div>
                  <strong>Reliable wired or wireless backhaul</strong> for consistent connectivity
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-3"></div>
                <div>
                  <strong>Redundant uplink if possible</strong> to prevent service interruptions
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-3"></div>
                <div>
                  <strong>Local caching vs cloud upload</strong> strategy for optimal performance
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-3"></div>
                <div>
                  <strong>Time sync, protocols</strong> (NTP, HTTPS) for system coordination
                </div>
              </li>
            </ul>
          </section>

          {/* Staff & training */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <Users className="h-8 w-8 text-green-600 mr-3" />
              Staff & training
            </h2>
            <div className="bg-green-50 rounded-lg p-6">
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-3"></div>
                  <div>
                    <strong>Train operators</strong> to swap media, monitor errors, basic troubleshooting
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-3"></div>
                  <div>
                    <strong>Routine cleaning of lenses</strong> and weather seals maintenance
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-3"></div>
                  <div>
                    <strong>Fallback procedures</strong> (e.g. offline storage, manual operation)
                  </div>
                </li>
              </ul>
            </div>
          </section>

          {/* Testing & go-live */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <CheckCircle className="h-8 w-8 text-blue-600 mr-3" />
              Testing & go-live
            </h2>
            <div className="bg-blue-50 rounded-lg p-6">
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-3"></div>
                  <div>
                    <strong>Run test shots during low hours</strong> to verify all components
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-3"></div>
                  <div>
                    <strong>Verify guest pathway</strong> to kiosk / QR access points
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-3"></div>
                  <div>
                    <strong>Monitor error logs first days</strong> for any system issues
                  </div>
                </li>
              </ul>
            </div>
          </section>

          {/* Preparation checklist */}
          <section className="mb-12 bg-neutral-50 rounded-lg p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Pre-installation checklist</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Infrastructure</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>☐ Power supply verified at all points</li>
                  <li>☐ Network connectivity tested</li>
                  <li>☐ Mounting points structurally sound</li>
                  <li>☐ Weather protection planned</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Operations</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>☐ Staff training scheduled</li>
                  <li>☐ Maintenance procedures documented</li>
                  <li>☐ Testing phase planned</li>
                  <li>☐ Guest flow pathways mapped</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Conclusion */}
          <section className="bg-orange-600 text-white rounded-lg p-8">
            <h2 className="text-3xl font-bold mb-4">Conclusion</h2>
            <p className="text-orange-100 text-lg">
              Thorough preparation of infrastructure and staff pays off. With clear expectations and support, the system can go live with minimal friction.
            </p>
          </section>

        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-neutral-50 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to plan your installation?
          </h3>
          <p className="text-gray-600 mb-6">
            Get expert guidance on preparing your attraction for photo system integration.
          </p>
          <Link
            to="/contact"
            className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
          >
            Plan Installation
          </Link>
        </div>
      </article>
    </div>
  );
};

export default PreparingAttractionInstall;