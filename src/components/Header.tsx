import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { IMAGE_PATHS } from '../utils/imageUtils';
import FastImage from './FastImage';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/' },
    { 
      name: 'Solutions', 
      href: '/sensor-free-photo-systems',
      hasDropdown: true,
      dropdownItems: [
        { name: 'OnrideCAM', href: '/solutions/onridecam' },
        { name: 'EASYcam', href: '/solutions/easycam' },
        { name: 'PhotoPoint', href: '/solutions/photopoint' },
        { name: 'SB-Kiosk', href: '/solutions/sb-kiosk' },
        { name: 'Technology', href: '/technology', divider: true },
      ]
    },
    { name: 'Industries', href: '/industries' },
    { name: 'Projects', href: '/projects' },
    { name: 'Resources', href: '/resources' },
    { name: 'How It Works', href: '/how-it-works' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActiveSolution = location.pathname.startsWith('/solutions/') || 
                          location.pathname === '/sensor-free-photo-systems' || 
                          location.pathname === '/technology';

  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-sm sticky top-0 z-50 border-b border-gray-100/50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 hover:opacity-90 transition-opacity duration-200">
            <FastImage
              src={IMAGE_PATHS.LOGO}
              alt="Liftpictures Logo" 
              className="h-9 w-9 rounded-full"
              usage="thumb"
              isCritical={true}
              width={36}
              height={36}
            />
            <span className="text-xl font-semibold text-gray-900 tracking-tight">Liftpictures</span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => (
              <div key={item.name} className="relative">
                {item.hasDropdown ? (
                  <div
                    className="relative"
                    onMouseEnter={() => setIsSolutionsOpen(true)}
                    onMouseLeave={() => setIsSolutionsOpen(false)}
                  >
                    <Link
                      to={item.href}
                      className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 whitespace-nowrap ${
                        isActiveSolution
                          ? 'text-orange-600 bg-orange-50'
                          : 'text-gray-700 hover:text-orange-600 hover:bg-gray-50'
                      }`}
                    >
                      {item.name}
                      <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-200 ${isSolutionsOpen ? 'rotate-180' : ''}`} />
                    </Link>
                    
                    {/* Dropdown */}
                    <div className={`absolute left-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-100 overflow-hidden transition-all duration-200 ${
                      isSolutionsOpen ? 'opacity-100 visible transform translate-y-0' : 'opacity-0 invisible transform -translate-y-2'
                    }`}>
                      <div className="py-1">
                        {item.dropdownItems?.map((dropdownItem, index) => (
                          <div key={dropdownItem.name}>
                            {dropdownItem.divider && index > 0 && (
                              <div className="my-1 border-t border-gray-100"></div>
                            )}
                            <Link
                              to={dropdownItem.href}
                              className={`block px-4 py-2 text-sm transition-colors duration-150 ${
                                location.pathname === dropdownItem.href
                                  ? 'text-orange-600 bg-orange-50'
                                  : 'text-gray-700 hover:text-orange-600 hover:bg-gray-50'
                              }`}
                            >
                              {dropdownItem.name}
                            </Link>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    to={item.href}
                    className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 whitespace-nowrap ${
                      location.pathname === item.href
                        ? 'text-orange-600 bg-orange-50'
                        : 'text-gray-700 hover:text-orange-600 hover:bg-gray-50'
                    }`}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
            
            {/* CTA Button */}
            <Link
              to="/contact"
              className="ml-6 px-4 py-2 bg-orange-600 text-white text-sm font-medium rounded-md hover:bg-orange-700 transition-colors duration-200 whitespace-nowrap"
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-50 transition-colors duration-200"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-100">
            <div className="py-2 space-y-1">
              {navigation.map((item) => (
                <div key={item.name}>
                  <Link
                    to={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block px-3 py-2 text-base font-medium rounded-md transition-colors duration-200 ${
                      location.pathname === item.href || (item.hasDropdown && isActiveSolution)
                        ? 'text-orange-600 bg-orange-50'
                        : 'text-gray-700 hover:text-orange-600 hover:bg-gray-50'
                    }`}
                  >
                    {item.name}
                  </Link>
                  {item.hasDropdown && (
                    <div className="ml-4 space-y-1">
                      {item.dropdownItems?.map((dropdownItem, index) => (
                        <div key={dropdownItem.name}>
                          {dropdownItem.divider && index > 0 && (
                            <div className="my-1 border-t border-gray-200"></div>
                          )}
                          <Link
                            to={dropdownItem.href}
                            onClick={() => setIsMenuOpen(false)}
                            className={`block px-3 py-1 text-sm rounded-md transition-colors duration-150 ${
                              location.pathname === dropdownItem.href
                                ? 'text-orange-600 bg-orange-50'
                                : 'text-gray-600 hover:text-orange-600 hover:bg-gray-50'
                            }`}
                          >
                            {dropdownItem.name}
                          </Link>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="block mx-3 mt-4 px-4 py-2 bg-orange-600 text-white text-center text-base font-medium rounded-md hover:bg-orange-700 transition-colors duration-200"
              >
                Get Quote
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;