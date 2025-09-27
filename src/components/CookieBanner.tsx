import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Cookie } from 'lucide-react';

const CookieBanner: React.FC = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Check if user has already made a choice
    const cookieChoice = localStorage.getItem('liftpictures-cookie-consent');
    if (!cookieChoice) {
      setShowBanner(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('liftpictures-cookie-consent', 'accepted');
    setShowBanner(false);
  };

  const handleDecline = () => {
    localStorage.setItem('liftpictures-cookie-consent', 'declined');
    setShowBanner(false);
  };

  if (!showBanner) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white shadow-lg border-t border-gray-700 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center space-x-3 flex-1 min-w-0">
            <Cookie className="h-5 w-5 text-orange-400 flex-shrink-0" />
            <p className="text-sm text-gray-200 flex-1">
              We use cookies to improve your experience. 
              <Link to="/datenschutz" className="text-orange-400 hover:text-orange-300 ml-1 underline">
                Learn more
              </Link>
            </p>
          </div>
          
          <div className="flex items-center space-x-2 flex-shrink-0">
            <button
              onClick={handleDecline}
              className="text-gray-300 hover:text-white text-sm px-3 py-1 rounded border border-gray-600 hover:border-gray-500 transition-colors"
            >
              Decline
            </button>
            <button
              onClick={handleAccept}
              className="bg-orange-600 hover:bg-orange-700 text-white text-sm px-4 py-1 rounded font-medium transition-colors"
            >
              Accept
            </button>
            <button
              onClick={handleDecline}
              className="text-gray-400 hover:text-white ml-2"
              aria-label="Close banner"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;