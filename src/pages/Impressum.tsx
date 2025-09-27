import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const Impressum: React.FC = () => {
  return (
    <>
      <SEO 
        title="Impressum | Liftpictures Fotosysteme"
        description="Rechtliche Angaben und Kontaktdaten von Liftpictures Fotosysteme, Bad Salzuflen, Deutschland."
      />
      <div lang="de">
        {/* Header */}
        <section className="bg-gray-800 text-white py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold text-white">
              Impressum
            </h1>
          </div>
        </section>

        {/* Content */}
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="prose prose-lg max-w-none">
            
            {/* Contact Information */}
            <div className="mb-12">
              <p className="text-lg text-gray-800 leading-relaxed">
                <strong>Liftpictures Fotosysteme</strong><br />
                Lehmkuhlstr. 18<br />
                32108 Bad Salzuflen<br />
                Deutschland
              </p>
              <p className="text-lg text-gray-800 leading-relaxed mt-4">
                <strong>Telefon:</strong> +49 5222 8504-90<br />
                <strong>E-Mail:</strong> <a href="mailto:info@liftpictures.com" className="text-orange-600 hover:text-orange-700">info@liftpictures.com</a>
              </p>
            </div>

            {/* Geschäftszeiten */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Geschäftszeiten</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                <strong>Mo – Fr:</strong> 08:30 – 17:00 Uhr<br />
                <strong>Sa:</strong> 09:00 – 12:00 Uhr (Service)
              </p>
            </section>

            {/* Handelsregistereintrag */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Handelsregistereintrag</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                <strong>Registergericht:</strong> Amtsgericht Lemgo<br />
                <strong>Registernummer:</strong> HRB 6664
              </p>
            </section>

            {/* Umsatzsteuer-Identifikationsnummer */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Umsatzsteuer-Identifikationsnummer</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                gemäß §27 Umsatzsteuergesetz: <strong>DE814667627</strong>
              </p>
            </section>

            {/* Inhaltlich Verantwortlicher */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Inhaltlich Verantwortlicher</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                gemäß §55 Rundfunkstaatsvertrag: <strong>Tom Nolting</strong> (Anschrift wie oben)
              </p>
            </section>

            {/* Haftungshinweis */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Haftungshinweis</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Trotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine Haftung für die Inhalte externer Links. Für den Inhalt der Seiten sind ausschließlich deren Betreiber verantwortlich.
              </p>
            </section>

            {/* CTA */}
            <div className="mt-16 bg-neutral-50 rounded-lg p-8 text-center">
              <Link
                to="/datenschutz"
                className="text-orange-600 hover:text-orange-700 font-bold text-lg"
              >
                Zur Datenschutzerklärung →
              </Link>
            </div>

          </div>
        </article>
      </div>
    </>
  );
};

export default Impressum;