import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Cpu, Monitor, Headphones, ArrowRight, Shield, Zap, Cloud, Settings } from 'lucide-react';

const Technology: React.FC = () => {
  const sections = [
    {
      icon: <Camera className="h-12 w-12 text-orange-600" />,
      title: "Cameras",
      description: "High-speed optics, IP protection, heated housings, sun/rain/snow tested.",
      features: [
        "High-speed capture capabilities",
        "IP67/68 weather protection",
        "Heated housings for winter operation",
        "UV-resistant lens coatings",
        "Low-light performance optimization"
      ]
    },
    {
      icon: <Cpu className="h-12 w-12 text-gray-600" />,
      title: "Processing Systems",
      description: "Industrial PCs (fanless options), UPS & backups, remote monitoring, redundant storage.",
      features: [
        "Industrial-grade fanless PCs",
        "Uninterruptible power supply",
        "Remote monitoring capabilities",
        "Redundant storage systems",
        "Real-time processing power"
      ]
    },
    {
      icon: <Monitor className="h-12 w-12 text-orange-500" />,
      title: "Software",
      description: "Real-time pipeline, automated quality control, automated tagging/sorting, guest web portal, revenue analytics dashboard.",
      features: [
        "Real-time processing pipeline",
        "Automated quality control",
        "Intelligent tagging and sorting",
        "Guest web portal access",
        "Revenue analytics dashboard"
      ]
    },
    {
      icon: <Headphones className="h-12 w-12 text-gray-600" />,
      title: "Integration & Support",
      description: "Turnkey install, staff training, 24/7 international support, multilingual UI.",
      features: [
        "Complete turnkey installation",
        "Comprehensive staff training",
        "24/7 international support",
        "Multilingual user interface",
        "Remote diagnostic capabilities"
      ]
    }
  ];

  const specs = [
    { label: 'Up to 4K', icon: <Camera className="h-4 w-4" /> },
    { label: '<1s processing', icon: <Zap className="h-4 w-4" /> },
    { label: 'Cloud or local', icon: <Cloud className="h-4 w-4" /> },
    { label: 'Redundant backup', icon: <Shield className="h-4 w-4" /> },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Technology engineered for theme park reliability
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
              Weather-sealed cameras, industrial PCs, real-time processing, automated QA, guest portals and analytics—engineered for theme park reliability.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {specs.map((spec, index) => (
                <div key={index} className="bg-orange-600 bg-opacity-90 rounded-full px-4 py-2 flex items-center space-x-2">
                  {spec.icon}
                  <span className="text-sm font-medium">{spec.label}</span>
                </div>
              ))}
            </div>
            <Link
              to="/contact"
              className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 inline-flex items-center"
            >
              Request Technical Specifications
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Technology Sections */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {sections.map((section, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className="flex items-center space-x-4 mb-6">
                    {section.icon}
                    <h2 className="text-3xl font-bold text-gray-900">
                      {section.title}
                    </h2>
                  </div>
                  <p className="text-xl text-gray-600 mb-8">
                    {section.description}
                  </p>
                  <ul className="space-y-3">
                    {section.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''} ${index === 0 ? 'bg-orange-600' : index === 1 ? 'bg-gray-600' : index === 2 ? 'bg-orange-500' : 'bg-gray-600'} rounded-lg p-8 min-h-[300px] flex items-center justify-center`}>
                  <div className="text-center text-white">
                    <div className="mb-4">
                      {React.cloneElement(section.icon, { className: "h-16 w-16 text-white mx-auto" })}
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{section.title}</h3>
                    <p className="text-blue-100">Professional-grade components designed for continuous operation</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Excellence */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Built for Demanding Environments
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every component is selected and tested for reliability in theme park conditions—from extreme weather to high-volume guest traffic.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <Shield className="h-12 w-12 text-orange-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Weather Sealed</h3>
              <p className="text-gray-600">IP67/68 protection against rain, snow, and dust</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <Zap className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">High Performance</h3>
              <p className="text-gray-600">Real-time processing with sub-second response</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <Cloud className="h-12 w-12 text-orange-500 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Flexible Storage</h3>
              <p className="text-gray-600">Cloud, local, or hybrid storage options</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <Settings className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Remote Management</h3>
              <p className="text-gray-600">Monitor and maintain systems from anywhere</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-orange-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Learn More About Our Technology?
          </h2>
          <p className="text-xl mb-8">
            Get detailed technical specifications and see how our systems can integrate with your attraction.
          </p>
          <Link
            to="/contact"
            className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 inline-flex items-center"
          >
            Request Technical Specifications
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
              "name": "Technology",
              "item": "/technology"
            }
          ]
        })}
      </script>
    </div>
  );
};

export default Technology;