import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mountain, Camera, Snowflake } from 'lucide-react';
import { IMAGE_PATHS } from '../utils/imageUtils';
import OptimizedImage from '../components/OptimizedImage';

const Projects: React.FC = () => {
  const projects = [
    {
      title: "Edelweiss Alpine Coaster",
      description: "Automated onride photos for alpine coaster with sensor-free capture system and weather-resistant housing.",
      icon: <Mountain className="h-8 w-8 text-orange-600" />,
      image: IMAGE_PATHS.PROJECTS.EDELWEISS,
      alt: "Edelweiss Alpine Coaster photo system installation",
      link: "/projects/edelweiss-alpine-coaster",
      highlights: ["Sensor-free capture", "Weather-resistant", "High guest take-rate"]
    },
    {
      title: "Titlis Cliff Walk",
      description: "Scenic photo point at altitude with winter-ready housings and branded output for mountain viewpoint.",
      icon: <Snowflake className="h-8 w-8 text-gray-600" />,
      image: IMAGE_PATHS.PROJECTS.TITLIS,
      alt: "Titlis Cliff Walk scenic photo point system",
      link: "/projects/titlis-cliff-walk",
      highlights: ["Winter-ready", "Branded output", "Remote monitoring"]
    },
    {
      title: "Plose Mountain",
      description: "Winter attraction photo system with heated enclosures and multilingual UI for mountain operations.",
      icon: <Camera className="h-8 w-8 text-orange-500" />,
      image: IMAGE_PATHS.PROJECTS.PLOSE,
      alt: "Plose Mountain photo system installation",
      link: "/projects/plose",
      highlights: ["Heated enclosures", "Multilingual UI", "Kiosk integration"]
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Trusted by attractions worldwide
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
              Real installations across alpine coasters, waterparks, theme parks and mountain attractions.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-neutral-50 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="h-64 bg-gray-200 overflow-hidden">
                  <OptimizedImage
                    src={project.image}
                    alt={project.alt}
                    className="w-full h-full object-contain"
                    usage="card"
                    aspectRatio="16/9"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    {project.icon}
                    <h3 className="text-xl font-bold text-gray-900">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    {project.description}
                  </p>
                  <div className="space-y-2 mb-6">
                    {project.highlights.map((highlight, highlightIndex) => (
                      <div key={highlightIndex} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                        <span className="text-sm text-gray-700">{highlight}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    to={project.link}
                    className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-lg transition-all inline-flex items-center"
                  >
                    View Case Study
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-orange-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Discuss Your Project?
          </h2>
          <p className="text-xl mb-8">
            Let's explore how our photo systems can enhance your attraction and boost guest satisfaction.
          </p>
          <Link
            to="/contact"
            className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 inline-flex items-center"
          >
            Discuss Your Project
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
              "name": "Projects",
              "item": "/projects"
            }
          ]
        })}
      </script>
    </div>
  );
};

export default Projects;