import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mountain, Zap, Droplets, Snowflake, Camera, Calendar, CheckCircle, Clock, Users, Star } from 'lucide-react';
import { IMAGE_PATHS } from '../utils/imageUtils';

const Industries: React.FC = () => {
  const quickJumps = [
    { name: 'Alpine Coasters', href: '#alpine-coasters', icon: <Mountain className="h-5 w-5" /> },
    { name: 'Rollercoasters', href: '#rollercoasters', icon: <Zap className="h-5 w-5" /> },
    { name: 'Waterparks', href: '#waterparks', icon: <Droplets className="h-5 w-5" /> },
    { name: 'Ski Resorts', href: '#ski-resorts', icon: <Snowflake className="h-5 w-5" /> },
    { name: 'Viewing Points', href: '#viewing-points', icon: <Camera className="h-5 w-5" /> },
    { name: 'Events', href: '#events', icon: <Calendar className="h-5 w-5" /> },
  ];

  const specs = [
    { label: 'Up to 4K', icon: <Camera className="h-4 w-4" /> },
    { label: '<1s processing', icon: <Clock className="h-4 w-4" /> },
    { label: 'Redundant backups', icon: <CheckCircle className="h-4 w-4" /> },
    { label: 'Cloud or local', icon: <Star className="h-4 w-4" /> },
  ];

  const faqs = [
    {
      question: 'How long does installation take?',
      answer: 'Typical onride installs complete in days; many PhotoPoint setups in a single day.'
    },
    {
      question: 'Do we need sensors on the track?',
      answer: 'No—our intelligent timing algorithms eliminate traditional track sensors.'
    },
    {
      question: 'What about bad weather?',
      answer: 'Weather-sealed housings, heated options and remote monitoring ensure reliable operation.'
    },
    {
      question: 'How do guests receive photos?',
      answer: 'Self-service kiosk, printed ticket/QR, and optional web portal with instant access.'
    }
  ];

  const [openFaq, setOpenFaq] = React.useState<number | null>(null);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Photo systems tailored to every attraction
            </h1>
            <p className="text-xl lg:text-2xl text-gray-100 mb-8 max-w-4xl mx-auto">
              From high-speed coasters to waterparks and mountain vistas—our sensor-free systems adapt to your environment and guest flow.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to="/contact"
                className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 inline-flex items-center justify-center"
              >
                Get a Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/projects"
                className="border-2 border-white hover:bg-white hover:text-gray-800 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all inline-flex items-center justify-center"
              >
                Case Studies
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Jump Section */}
      <section className="py-12 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Jump to Your Industry</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {quickJumps.map((jump, index) => (
              <a
                key={index}
                href={jump.href}
                className="bg-white hover:bg-orange-50 border border-gray-200 hover:border-orange-300 rounded-lg p-4 text-center transition-all group"
              >
                <div className="flex justify-center mb-2 text-gray-600 group-hover:text-orange-600">
                  {jump.icon}
                </div>
                <span className="text-sm font-medium text-gray-900 group-hover:text-orange-600">
                  {jump.name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Alpine Coasters Section */}
      <section id="alpine-coasters" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Alpine coaster photo systems that run themselves
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Capture every sled automatically—no track sensors, minimal maintenance, fast setup on existing structures.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">Automatic timing</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">Weather-resistant housings</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">Simple mounting & service</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">Instant kiosk & web portal</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 mb-8">
                {specs.map((spec, index) => (
                  <div key={index} className="bg-gray-100 rounded-full px-4 py-2 flex items-center space-x-2">
                    {spec.icon}
                    <span className="text-sm font-medium text-gray-700">{spec.label}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link
                  to="/contact"
                  className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-lg transition-all inline-flex items-center justify-center"
                >
                  Get Alpine Coaster Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  to="/solutions/onridecam"
                  className="border-2 border-gray-300 hover:border-orange-600 text-gray-700 hover:text-orange-600 font-bold py-3 px-6 rounded-lg transition-all inline-flex items-center justify-center"
                >
                  OnrideCAM Solution
                </Link>
                <Link
                  to="/projects/edelweiss-alpine-coaster"
                  className="text-orange-600 hover:text-orange-700 font-bold py-3 px-6 rounded-lg transition-all inline-flex items-center justify-center"
                >
                  Case: Edelweiss
                </Link>
              </div>
            </div>
            <div className="bg-orange-600 rounded-lg p-4">
              <img 
                src={IMAGE_PATHS.INDUSTRIES.ALPINE_COASTERS}
                alt="alpine coaster onride photo captured by Liftpictures"
                className="w-full h-full object-contain rounded-lg"
                onError={(e) => {
                  console.warn('Alpine coasters image failed to load');
                  e.currentTarget.src = IMAGE_PATHS.FALLBACK;
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Rollercoasters Section */}
      <section id="rollercoasters" className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-gray-600 rounded-lg p-4 lg:order-2">
              <img 
                src={IMAGE_PATHS.INDUSTRIES.ROLLERCOASTERS}
                alt="rollercoaster photo by Liftpictures system"
                className="w-full h-full object-contain rounded-lg"
                onError={(e) => {
                  console.warn('Rollercoasters image failed to load');
                  e.currentTarget.src = IMAGE_PATHS.FALLBACK;
                }}
              />
            </div>
            <div className="lg:order-1">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                High-speed onride photos built for theme parks
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Industrial PCs and advanced processing deliver reliable capture at speed—with automated QA and sorting to keep operations simple.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">Multi-camera angles</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">Automated tagging</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">Kiosk & mobile delivery</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">Revenue analytics</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link
                  to="/contact"
                  className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-lg transition-all inline-flex items-center justify-center"
                >
                  Get Theme Park Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  to="/solutions/onridecam"
                  className="border-2 border-gray-300 hover:border-orange-600 text-gray-700 hover:text-orange-600 font-bold py-3 px-6 rounded-lg transition-all inline-flex items-center justify-center"
                >
                  OnrideCAM
                </Link>
                <Link
                  to="/solutions/sb-kiosk"
                  className="text-orange-600 hover:text-orange-700 font-bold py-3 px-6 rounded-lg transition-all inline-flex items-center justify-center"
                >
                  SB-Kiosk
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Waterparks Section */}
      <section id="waterparks" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Splash-proof photo systems for water attractions
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Rugged housings and smart timing deliver bright, fun photos guests love.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">Weather-sealed cameras</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">Branded overlays</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">Queue-friendly kiosks</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">Social-share portals</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link
                  to="/contact"
                  className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-lg transition-all inline-flex items-center justify-center"
                >
                  Get Waterpark Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  to="/solutions/onridecam"
                  className="border-2 border-gray-300 hover:border-orange-600 text-gray-700 hover:text-orange-600 font-bold py-3 px-6 rounded-lg transition-all inline-flex items-center justify-center"
                >
                  OnrideCAM
                </Link>
                <Link
                  to="/solutions/sb-kiosk"
                  className="text-orange-600 hover:text-orange-700 font-bold py-3 px-6 rounded-lg transition-all inline-flex items-center justify-center"
                >
                  SB-Kiosk
                </Link>
              </div>
            </div>
            <div className="bg-orange-500 rounded-lg p-4">
              <img 
                src={IMAGE_PATHS.INDUSTRIES.WATERPARKS}
                alt="waterpark ride photo by Liftpictures"
                className="w-full h-full object-contain rounded-lg"
                onError={(e) => {
                  console.warn('Waterparks image failed to load');
                  e.currentTarget.src = IMAGE_PATHS.FALLBACK;
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Ski Resorts Section */}
      <section id="ski-resorts" className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-gray-600 rounded-lg p-4 lg:order-2">
              <img 
                src={IMAGE_PATHS.INDUSTRIES.SKI_RESORTS}
                alt="winter scenic photo point by Liftpictures"
                className="w-full h-full object-contain rounded-lg"
                onError={(e) => {
                  console.warn('Ski resorts image failed to load');
                  e.currentTarget.src = IMAGE_PATHS.FALLBACK;
                }}
              />
            </div>
            <div className="lg:order-1">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Winter-ready photo solutions for mountain attractions
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Low-temperature operation, heated enclosures and remote support keep systems running all season.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">Photo points & winter coasters</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">Heated housings</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">Cloud or local</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">Multi-language UI</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link
                  to="/contact"
                  className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-lg transition-all inline-flex items-center justify-center"
                >
                  Get Mountain Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  to="/solutions/onridecam"
                  className="border-2 border-gray-300 hover:border-orange-600 text-gray-700 hover:text-orange-600 font-bold py-3 px-6 rounded-lg transition-all inline-flex items-center justify-center"
                >
                  OnrideCAM
                </Link>
                <Link
                  to="/projects/titlis-cliff-walk"
                  className="text-orange-600 hover:text-orange-700 font-bold py-3 px-6 rounded-lg transition-all inline-flex items-center justify-center"
                >
                  Case: Titlis Cliff Walk
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Observation Bridges Section */}
      <section id="viewing-points" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Viewing points that monetize the moment
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Fixed-location PhotoPoint with composition guidance and branded prints—ideal for viewing points, decks and scenic locations.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">Remote trigger & presets</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">Branded overlays</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">Instant print or QR code</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">Offline-capable</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link
                  to="/contact"
                  className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-lg transition-all inline-flex items-center justify-center"
                >
                  Get PhotoPoint Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  to="/solutions/photopoint"
                  className="border-2 border-gray-300 hover:border-orange-600 text-gray-700 hover:text-orange-600 font-bold py-3 px-6 rounded-lg transition-all inline-flex items-center justify-center"
                >
                  PhotoPoint Solution
                </Link>
              </div>
            </div>
            <div className="bg-orange-600 rounded-lg p-4">
              <img 
                src={IMAGE_PATHS.INDUSTRIES.VIEWING_POINTS}
                alt="scenic viewing point photo system by Liftpictures"
                className="w-full h-full object-contain rounded-lg"
                onError={(e) => {
                  console.warn('Viewing points image failed to load');
                  e.currentTarget.src = IMAGE_PATHS.FALLBACK;
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-gray-600 rounded-lg p-4 lg:order-2">
              <img 
                src={IMAGE_PATHS.INDUSTRIES.EVENTS}
                alt="event photo system by Liftpictures"
                className="w-full h-full object-contain rounded-lg"
                onError={(e) => {
                  console.warn('Events image failed to load');
                  e.currentTarget.src = IMAGE_PATHS.FALLBACK;
                }}
              />
            </div>
            <div className="lg:order-1">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Turnkey event photo systems with branded experiences
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Fast to deploy, easy to run—ideal for festivals, fairs and seasonal operations.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">Rapid setup</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">Custom branding</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">Data capture</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span className="text-gray-700">On-site or cloud</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link
                  to="/contact"
                  className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-lg transition-all inline-flex items-center justify-center"
                >
                  Plan Your Event Setup
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  to="/solutions/photopoint"
                  className="border-2 border-gray-300 hover:border-orange-600 text-gray-700 hover:text-orange-600 font-bold py-3 px-6 rounded-lg transition-all inline-flex items-center justify-center"
                >
                  PhotoPoint
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-neutral-50 rounded-lg">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full text-left p-6 focus:outline-none focus:ring-2 focus:ring-orange-500 rounded-lg"
                >
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-bold text-gray-900">{faq.question}</h3>
                    <div className={`transform transition-transform ${openFaq === index ? 'rotate-180' : ''}`}>
                      <ArrowRight className="h-5 w-5 text-gray-500 rotate-90" />
                    </div>
                  </div>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-orange-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold mb-6">
            Ready to match a solution to your attraction?
          </h3>
          <Link
            to="/contact"
            className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 inline-flex items-center"
          >
            Get a Custom Quote
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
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
              "name": "Industries",
              "item": "/industries"
            }
          ]
        })}
      </script>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Liftpictures Fotosysteme",
          "areaServed": "Worldwide"
        })}
      </script>
    </div>
  );
};

export default Industries;