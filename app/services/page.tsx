import Link from "next/link";
import Navbar from "../components/Navbar";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* HERO SECTION */}
      <section className="bg-slate-900 text-white py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
            Our Services at Smart4Us Flight
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We offer a comprehensive range of travel and aviation services designed to make every journey smooth, secure, and stress-free. From booking your flight to securing your travel documents, we are your trusted partner every step of the way.
          </p>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="container mx-auto px-6 py-16 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Flight Booking */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition duration-300">
            <div className="text-4xl mb-4">✈️</div>
            <h3 className="text-2xl font-bold text-slate-800 mb-3">Flight Booking</h3>
            <p className="text-gray-600 leading-relaxed">
              Let us take the hassle out of planning your trip. Our flight booking service covers both local and international routes, ensuring you get the best available fares, convenient schedules, and a seamless booking experience.
            </p>
          </div>

          {/* Hotel Reservations */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition duration-300">
            <div className="text-4xl mb-4">🏨</div>
            <h3 className="text-2xl font-bold text-slate-800 mb-3">Hotel Reservations</h3>
            <p className="text-gray-600 leading-relaxed">
              Your comfort is our priority. We help you secure comfortable, convenient, and affordable accommodation anywhere in the world through our trusted network of hotel partners.
            </p>
          </div>

          {/* Escort Duty */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition duration-300">
            <div className="text-4xl mb-4">🛡️</div>
            <h3 className="text-2xl font-bold text-slate-800 mb-3">Escort Duty</h3>
            <p className="text-gray-600 leading-relaxed">
              We provide professional escort and accompaniment services for VIPs, corporate executives, dignitaries, and special guests. Our trained personnel ensure safety and peace of mind throughout the journey.
            </p>
          </div>

          {/* Travel Insurance */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition duration-300">
            <div className="text-4xl mb-4">🛟</div>
            <h3 className="text-2xl font-bold text-slate-800 mb-3">Travel Insurance</h3>
            <p className="text-gray-600 leading-relaxed">
              Travel with confidence knowing you're protected. Our travel insurance solutions cover unexpected events such as trip cancellations, medical emergencies, and lost luggage.
            </p>
          </div>

          {/* Flight Charter */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition duration-300">
            <div className="text-4xl mb-4">🛫</div>
            <h3 className="text-2xl font-bold text-slate-800 mb-3">Flight Charter</h3>
            <p className="text-gray-600 leading-relaxed">
              Need flexibility, privacy, and convenience? Our flight charter services offer customized air travel for individuals, corporate groups, and special events on your own schedule.
            </p>
          </div>

          {/* Passport Assistance */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition duration-300">
            <div className="text-4xl mb-4">📘</div>
            <h3 className="text-2xl font-bold text-slate-800 mb-3">Passport Assistance</h3>
            <p className="text-gray-600 leading-relaxed">
              We assist with international passport processing and guidance, helping you navigate the application and renewal process with ease so nothing stands between you and your next destination.
            </p>
          </div>

          {/* Proof of Funds */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition duration-300 lg:col-span-3 lg:w-2/3 lg:mx-auto">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-2xl font-bold text-slate-800 mb-3">Proof of Funds (POF)</h3>
            <p className="text-gray-600 leading-relaxed">
              Many international destinations and visa applications require proof of funds. We provide reliable POF services to support your visa applications and financial documentation needs with the utmost professionalism and confidentiality.
            </p>
          </div>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-8">Why Choose Smart4Us Flight?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left text-lg text-gray-300">
            <div className="flex items-center gap-3 bg-slate-800 p-4 rounded-lg"><span className="text-green-400">✅</span> All-in-one travel solutions</div>
            <div className="flex items-center gap-3 bg-slate-800 p-4 rounded-lg"><span className="text-green-400">✅</span> Local and international coverage</div>
            <div className="flex items-center gap-3 bg-slate-800 p-4 rounded-lg"><span className="text-green-400">✅</span> Customer-first approach</div>
            <div className="flex items-center gap-3 bg-slate-800 p-4 rounded-lg"><span className="text-green-400">✅</span> Professional and trustworthy team</div>
            <div className="flex items-center gap-3 bg-slate-800 p-4 rounded-lg md:col-span-2"><span className="text-green-400">✅</span> Reliable partnerships with airlines, hotels, and insurance providers</div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center bg-gray-50">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">Your journey, our priority.</h2>
          <p className="text-lg text-gray-600 mb-8">
            Whatever your travel needs, Smart4Us Flight is here to make it smart, smooth, and stress-free.
          </p>
          <Link 
            href="/#form" 
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-full transition shadow-lg text-lg inline-block"
          >
            Get a Quote Today
          </Link>
        </div>
      </section>

    </div>
  );
}