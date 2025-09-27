import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Users, Globe, Zap, Shield, Wrench, TrendingUp } from 'lucide-react';
import { IMAGE_PATHS } from '../utils/imageUtils';
import FastImage from '../components/FastImage';
import OptimizedImage from '../components/OptimizedImage';

const Home: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  const [textVisible, setTextVisible] = React.useState(false);
  const [hasAnimated, setHasAnimated] = React.useState(false);
  
  const heroImages = IMAGE_PATHS.HERO_CAROUSEL;

  // Preload critical hero images for instant display
  React.useEffect(() => {
    // Preload first 3 hero images for instant carousel
    heroImages.slice(0, 3).forEach((src, index) => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = src;
      link.fetchPriority = index === 0 ? 'high' : 'low';
      document.head.appendChild(link);
    });
  }, []);

  React.useEffect(() => {
    // Initial text animation on first load
    if (!hasAnimated) {
      setTimeout(() => {
        setTextVisible(true);
        setHasAnimated(true);
      }, 500); // Delay before first appearance
    }

    const interval = setInterval(() => {
      // Only change images, keep text visible after first animation
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % heroImages.length
      );
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval);
  }, [heroImages.length, hasAnimated]);

  const benefits = [
    {
      icon: <Zap className="h-8 w-8 text-orange-600" />,
      title: "Sensor-Based Precision",
      description: "OnrideCAM systems with speed measurement and professional flash for precise capture on dynamic attractions."
    },
    {
      icon: <Shield className="h-8 w-8 text-green-600" />,
      title: "Self-Triggering PhotoPoints",
      description: "Guest-activated or motion-detection systems for scenic viewpoints and observation decks."
    },
    {
      icon: <Wrench className="h-8 w-8 text-gray-600" />,
      title: "Industrial Reliability",
      description: "Weather-sealed housings and industrial PCs designed for continuous operation in all conditions."
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-orange-500" />,
      title: "Revenue Generation",
      description: "Complete systems from capture to sale with kiosks, web portals, and analytics for maximum profitability."
    }
  ];

  const stats = [
    { number: "2006", label: "Founded" },
    { number: "Global", label: "Projects" },
    { number: "Photo", label: "Systems" },
    { number: "Support", label: "Available" }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gray-800 text-white">
        {/* Mobile Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat sm:hidden"
          style={{ backgroundImage: `url("/assets/liftpicutres-onridecam-edelwies1.jpg")` }}
        ></div>
        {/* Desktop Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat hidden sm:block"
          style={{ backgroundImage: `url("/assets/liftpicutres-onridecam-edelwies.jpeg")` }}
        ></div>
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className={`transition-opacity duration-500 ${textVisible ? 'opacity-100' : 'opacity-0'}`}>
              {/* Mobile Quote Button - Above Text */}
              <div className="sm:hidden mb-6">
                <Link
                  to="/contact"
                  className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-lg text-base transition-all transform hover:scale-105 flex items-center justify-center shadow-lg border-2 border-orange-600"
                >
                  Get a Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
                Professional{' '}
                <span className="text-orange-500">photo & video systems</span>{' '}
                for attractions
              </h1>
              <p className="text-xl lg:text-2xl text-blue-100 mb-8">
                Robust photo & video systems for attractions: sensor-based onride cameras with speed measurement & flash, plus self-triggering PhotoPoints for scenic locations.
              </p>
              
              {/* Buttons Section */}
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                {/* Desktop Quote Button */}
                <div className="hidden sm:block">
                  <Link
                    to="/contact"
                    className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 flex items-center justify-center shadow-lg border-2 border-orange-600"
                  >
                    Get a Quote
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </div>
                
                {/* Request Demo Button - Smaller on Mobile */}
                <Link
                  to="/how-it-works"
                  className="border-2 border-white hover:bg-white hover:text-gray-800 text-white font-bold py-3 px-6 sm:py-4 sm:px-8 rounded-lg text-base sm:text-lg transition-all flex items-center justify-center backdrop-blur-sm bg-white bg-opacity-10"
                >
                  Request Demo
                  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                </Link>
              </div>
            </div>
            
            {/* Rotating Images */}
            <div className="relative">
              <div className="relative w-full h-96 rounded-lg overflow-hidden shadow-2xl">
                {heroImages.map((image, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000 ${
                      index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <FastImage
                      src={image}
                      alt={`Attraction photo system ${index + 1}`}
                      className="w-full h-full object-contain"
                      usage="hero"
                      isCritical={index <= 2}
                      aspectRatio="4/3"
                    />
                  </div>
                ))}
              </div>
              
              {/* Image indicators */}
              <div className="flex justify-center mt-4 space-x-2">
                {heroImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentImageIndex 
                        ? 'bg-orange-500 scale-110' 
                        : 'bg-white bg-opacity-50 hover:bg-opacity-75'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md">
                <div className="text-3xl font-bold text-orange-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Liftpictures Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose Liftpictures
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional photo & video systems engineered for attractions since 2006 - from high-speed rides to scenic viewpoints.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  {benefit.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Advantage Section */}
      <section className="py-20 bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Comprehensive Solutions
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                From sensor-based onride systems to self-triggering PhotoPoints - professional solutions for every attraction type.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-400" />
                  <span className="text-lg">Speed measurement & flash for dynamic rides</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-400" />
                  <span className="text-lg">Self-triggering systems for scenic locations</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-400" />
                  <span className="text-lg">Weather-sealed for year-round operation</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-orange-400" />
                  <span className="text-lg">International project experience</span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-8 text-gray-900">
              <div className="text-center">
                <Users className="h-16 w-16 text-orange-600 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">Professional Photo & Video Systems</h3>
                <p className="text-gray-600 mb-3 text-sm">
                  Sensor-based and self-triggering systems installed at attractions worldwide.
                </p>
                <div className="flex items-center justify-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="font-medium text-sm">Operating since 2006</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Guest Experiences
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Guest comments about their photo experiences at Liftpictures installations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-neutral-50 rounded-lg p-6 shadow-md">
              <div className="mb-4">
                <div className="text-orange-600 text-4xl mb-4">"</div>
                <p className="text-gray-700 italic">
                  Eins meiner absoluten Lieblingsbilder von mir und meiner Tochter ist bei euch auf der Sommerrodelbahn entstanden 😍 Dieses glückselige Lachen von ihr ist so wunderschön ❤️
                </p>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span>Instagram user (@mimi_vivesno_und_ich), Edelweiss Alpine Coaster</span>
              </div>
            </div>

            <div className="bg-neutral-50 rounded-lg p-6 shadow-md">
              <div className="mb-4">
                <div className="text-orange-600 text-4xl mb-4">"</div>
                <p className="text-gray-700 italic">
                  Traumhaft schön im Edelweiss Park für Jung oder Alt, eine Wildwasserbahn oder mit Flitzer im Wasserkanal fehlt noch. Am Hang selbst scheint den ganzen Tag die Sonne hin wäre gute Attraktion. Ich wünsche dem Edelweisspark weiterhin viel Erfolg ✨🔥🎢
                </p>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span>Instagram user (@jurgenmuller728)</span>
              </div>
            </div>

            <div className="bg-neutral-50 rounded-lg p-6 shadow-md">
              <div className="mb-4">
                <div className="text-orange-600 text-4xl mb-4">"</div>
                <p className="text-gray-700 italic">
                  Ein Besuch im Edelweiss Park ist für uns jedes Jahr Pflicht. Die Fotos von der Rodelbahn sind ein Highlight für die ganze Familie.
                </p>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span>Visitor feedback (Instagram)</span>
              </div>
            </div>
          </div>

          <div className="text-center mt-8">
            <p className="text-sm text-gray-500">
              Collected from real Instagram comments on Edelweiss attraction posts.
            </p>
            <a
              href="https://www.instagram.com/liftpictures_fotosysteme/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 mt-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              <span>Follow @liftpictures_fotosysteme</span>
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-orange-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Enhance Your Attraction?
          </h2>
          <p className="text-xl mb-8">
            Get professional photo & video systems that boost guest satisfaction and generate revenue.
          </p>
          <Link
            to="/contact"
            className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 inline-flex items-center"
          >
            Contact Us
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;