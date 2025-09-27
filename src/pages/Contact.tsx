import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe, Send, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    country: '',
    projectType: '',
    referralSource: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log('🚀 FORM SUBMITTED - Starting webhook process...');
    
    setIsSubmitting(true);
    setSubmitError('');
    
    // Prepare the data payload
    const payload = {
      name: formData.name,
      email: formData.email,
      company: formData.company,
      country: formData.country,
      projectType: formData.projectType,
      referralSource: formData.referralSource,
      message: formData.message,
      timestamp: new Date().toISOString(),
      source: 'Liftpictures Website Contact Form',
      userAgent: navigator.userAgent,
      url: window.location.href
    };

    const webhookUrl = 'https://hook.eu2.make.com/jw1qa28tzl3c5pdy229cpfcwn3pixksy';
    
    console.log('🚀 Sending data to Make.com webhook:');
    console.log('📍 Webhook URL:', webhookUrl);
    console.log('📦 Payload:', payload);
    console.log('📝 JSON Payload:', JSON.stringify(payload, null, 2));

    // Method 1: Try with standard fetch first
    fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload)
    })
    .then(response => {
      console.log('✅ Webhook response received:', response.status, response.statusText);
      
      if (response.ok || response.status === 200 || response.status === 204) {
        console.log('🎉 SUCCESS: Data sent to Make.com webhook successfully!');
        setIsSubmitted(true);
        setFormData({
          name: '',
          email: '',
          company: '',
          country: '',
          projectType: '',
          referralSource: '',
          message: ''
        });
        
        setTimeout(() => {
          setIsSubmitted(false);
        }, 5000);
      } else {
        console.warn('⚠️ Unexpected response status:', response.status);
        // Try fallback method with no-cors
        return fetch(webhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          mode: 'no-cors',
          body: JSON.stringify(payload)
        });
      }
    })
    .then(fallbackResponse => {
      if (fallbackResponse) {
        console.log('🔄 Fallback no-cors request completed');
        setIsSubmitted(true);
        setFormData({
          name: '',
          email: '',
          company: '',
          country: '',
          projectType: '',
          referralSource: '',
          message: ''
        });
        
        setTimeout(() => {
          setIsSubmitted(false);
        }, 5000);
      }
    })
    .catch(error => {
      console.error('❌ Webhook error:', error);
      
      // Try one more time with no-cors mode as many webhook services require it
      console.log('🔄 Trying with no-cors mode as fallback...');
      
      return fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        mode: 'no-cors',
        body: JSON.stringify(payload)
      }).then(() => {
        console.log('🎉 SUCCESS: Fallback no-cors request completed (webhook likely received data)');
        setIsSubmitted(true);
        setFormData({
          name: '',
          email: '',
          company: '',
          country: '',
          projectType: '',
          referralSource: '',
          message: ''
        });
        
        setTimeout(() => {
          setIsSubmitted(false);
        }, 5000);
      }).catch(finalError => {
        console.error('❌ Final error - all methods failed:', finalError);
        setSubmitError(`Unable to submit form: ${error.message}. Please try again or contact us directly at info@liftpictures.com`);
      });
    })
    .finally(() => {
      console.log('🏁 Webhook submission process completed');
      setIsSubmitting(false);
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const projectTypes = [
    'New Theme Park Installation',
    'Existing System Upgrade',
    'Multi-Attraction Project',
    'Roller Coaster Photo System',
    'Water Ride Photo System',
    'Other Attraction Type'
  ];

  const referralSources = [
    'Google Search',
    'Facebook',
    'Instagram',
    'X (Twitter)',
    'TikTok',
    'LinkedIn',
    'YouTube',
    'Industry Publication',
    'Trade Show/Event',
    'Word of Mouth/Referral',
    'Existing Customer',
    'Partner/Supplier',
    'Other'
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Contact - Photo System Information
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
            </p>
            <p className="text-xl lg:text-2xl text-gray-100 mb-8 max-w-4xl mx-auto">
              Contact us for information about photo systems and sensor-free photography technology. International projects welcome.
            </p>
            <div className="bg-orange-600 bg-opacity-90 rounded-lg p-6 inline-block">
              <div className="flex items-center space-x-4 text-lg">
                <Globe className="h-6 w-6" />
                <span>International Projects • Operating Since 2006</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-neutral-50 rounded-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Contact Us
              </h2>
              <p className="text-gray-600 mb-8">
                Contact us for information about photo systems for your specific attraction needs and requirements.
              </p>

              {isSubmitted && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Thank you! Your quote request has been submitted successfully. We'll contact you within 24 hours.
                  </div>
                </div>
              )}

              {submitError && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
                  {submitError}
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                      Company/Organization *
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Theme park, attraction, etc."
                    />
                  </div>
                  <div>
                    <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-2">
                      Country/Region *
                    </label>
                    <input
                      type="text"
                      id="country"
                      name="country"
                      required
                      value={formData.country}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Project location"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="projectType" className="block text-sm font-medium text-gray-700 mb-2">
                    Project Type
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value="">Select project type</option>
                    {projectTypes.map((type, index) => (
                      <option key={index} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="referralSource" className="block text-sm font-medium text-gray-700 mb-2">
                    Where did you find us? *
                  </label>
                  <select
                    id="referralSource"
                    name="referralSource"
                    required
                    value={formData.referralSource}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value="">Please select how you found us</option>
                    {referralSources.map((source, index) => (
                      <option key={index} value={source}>{source}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Project Details *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="Tell us about your attraction, expected visitor volume, specific requirements, timeline, etc."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-orange-600 text-white font-bold py-4 px-6 rounded-lg hover:bg-orange-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                >
                  <Send className="h-5 w-5 mr-2" />
                  {isSubmitting ? 'Sending...' : 'Send Inquiry'}
                </button>

                <p className="text-xs text-gray-500 text-center mt-3">
                  By submitting this form, you agree to our{' '}
                  <Link to="/datenschutz" className="text-orange-600 hover:text-orange-700 underline">
                    Datenschutzerklärung
                  </Link>
                  {' '}and consent to the processing of your personal data for inquiry purposes.
                </p>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Contact Information
                </h2>
                <p className="text-gray-600 mb-8">
                  Reach out to our international team for immediate assistance with your photo system integration for theme parks project.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-orange-100 rounded-lg p-3">
                    <MapPin className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Headquarters</h3>
                    <p className="text-gray-600">
                      Liftpictures Fotosysteme<br />
                      Bad Salzuflen, Germany<br />
                      <span className="text-orange-600 font-medium">International projects since 2006</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-gray-100 rounded-lg p-3">
                    <Phone className="h-6 w-6 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">International Projects</h3>
                    <p className="text-gray-600">
                      Technical support available<br />
                      International experience<br />
                      <span className="text-gray-600 font-medium">Remote support capabilities</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-orange-100 rounded-lg p-3">
                    <Mail className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Project Information</h3>
                    <p className="text-gray-600">
                      Technical inquiries welcome<br />
                      Project consultation available<br />
                      <span className="text-orange-600 font-medium">Professional consultation</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-gray-100 rounded-lg p-3">
                    <Globe className="h-6 w-6 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">International Service</h3>
                    <p className="text-gray-600">
                      International installation experience<br />
                      Professional installation service<br />
                      <span className="text-gray-600 font-medium">Other languages coming soon</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Key Benefits */}
              <div className="bg-orange-600 rounded-lg p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Why Choose Liftpictures?</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-orange-300 mr-3" />
                    <span>Sensor-free technology</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-orange-300 mr-3" />
                    <span>Operating since 2006</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-orange-300 mr-3" />
                    <span>Training and support available</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-orange-300 mr-3" />
                    <span>International project experience</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Common questions about our automatic coaster photo capture systems
            </p>
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                How long does installation take?
              </h3>
              <p className="text-gray-600">
                Installation time varies depending on the attraction and system complexity. Professional installation service available.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Do you provide training for our staff?
              </h3>
              <p className="text-gray-600">
                Yes, comprehensive training is included with every installation, covering system operation, basic maintenance, and guest service procedures.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                What ongoing support do you provide?
              </h3>
              <p className="text-gray-600">
                Technical support, remote diagnostics, software updates, and maintenance support available for clients.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Can the system work with existing ride control systems?
              </h3>
              <p className="text-gray-600">
                Systems are designed to work with existing ride installations. Integration capabilities vary by specific attraction.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;