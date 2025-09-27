import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, DollarSign, Settings, Camera, Monitor, Wrench } from 'lucide-react';

const Resources: React.FC = () => {
  const articles = [
    {
      title: "How automated ride photos increase guest spending",
      description: "Practical strategies to raise per-cap revenue with pricing, bundles and instant access.",
      icon: <DollarSign className="h-8 w-8 text-orange-600" />,
      slug: "automated-ride-photos-increase-spending",
      readTime: "5 min read"
    },
    {
      title: "Sensor-free vs. sensor-based: what operators should know",
      description: "Reliability, maintenance, TCO and deployment speed comparison for attraction operators.",
      icon: <Settings className="h-8 w-8 text-gray-600" />,
      slug: "sensor-free-vs-sensor-based-comparison",
      readTime: "7 min read"
    },
    {
      title: "Designing a profitable scenic PhotoPoint",
      description: "Composition guidance, branding, and throughput tips for maximizing photo point revenue.",
      icon: <Camera className="h-8 w-8 text-orange-500" />,
      slug: "designing-profitable-scenic-photopoint",
      readTime: "6 min read"
    },
    {
      title: "Kiosk UX: faster queues, higher conversion",
      description: "Layouts, languages, payment options and design principles for self-service photo kiosks.",
      icon: <Monitor className="h-8 w-8 text-gray-600" />,
      slug: "kiosk-ux-faster-queues-higher-conversion",
      readTime: "4 min read"
    },
    {
      title: "Preparing your attraction for a photo system install",
      description: "Cabling, mounting, network requirements and staff training considerations for smooth deployment.",
      icon: <Wrench className="h-8 w-8 text-orange-600" />,
      slug: "preparing-attraction-photo-system-install",
      readTime: "8 min read"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Insights on attraction photography
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
              Expert guidance on photo systems, revenue optimization, and operational best practices for attraction operators worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <div key={index} className="bg-neutral-50 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center space-x-3 mb-4">
                  {article.icon}
                  <span className="text-sm text-gray-500">{article.readTime}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {article.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {article.description}
                </p>
                <Link
                  to={`/resources/${article.slug}`}
                  className="text-orange-600 hover:text-orange-700 font-bold inline-flex items-center"
                >
                  Read Article
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-orange-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Implement These Insights?
          </h2>
          <p className="text-xl mb-8">
            Get expert guidance on implementing photo systems that maximize revenue and guest satisfaction.
          </p>
          <Link
            to="/contact"
            className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 inline-flex items-center"
          >
            Get Expert Consultation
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
              "name": "Resources",
              "item": "/resources"
            }
          ]
        })}
      </script>
    </div>
  );
};

export default Resources;