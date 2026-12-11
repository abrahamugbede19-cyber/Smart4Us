import Link from "next/link";
import Navbar from "../components/Navbar"; // <-- IMPORTED NAVBAR HERE

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      
      <Navbar /> {/* <-- ADDED NAVBAR HERE */}

      {/* HERO SECTION */}
      <section className="bg-slate-900 text-white py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
            Smart4Us Flight — Your Trusted Travel Partner
          </h1>
          <p className="text-xl text-gray-300">
            We believe that every journey should be seamless, memorable, and tailored to your unique needs.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="container mx-auto px-6 py-16 max-w-5xl flex-grow">
        
        {/* WELCOME */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">Welcome to Smart4Us Flight</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-4">
            At Smart4Us Flight, we believe that every journey should be seamless, memorable, and tailored to your unique needs. Whether you're traveling for business, leisure, or a special occasion, we are your one-stop travel solutions provider, committed to making your travel experience effortless from start to finish.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            Smart4Us Flight is a full-service travel and aviation company dedicated to connecting people to their destinations — both locally and internationally. With a passion for excellence and a deep understanding of the travel industry, we have built a reputation for reliability, professionalism, and customer-first service.
          </p>
        </div>

        {/* OUR SERVICES */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-8 border-b-2 border-sky-500 inline-block pb-2">Our Services</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <h3 className="text-xl font-bold text-slate-800 mb-3">✈️ Flight Ticket Booking</h3>
              <p className="text-gray-600">
                Skip the stress of searching multiple platforms. Our experienced team handles flight bookings for both domestic and international routes, securing the best fares and schedules that suit your travel plans.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <h3 className="text-xl font-bold text-slate-800 mb-3">🌍 Local & International Coverage</h3>
              <p className="text-gray-600">
                From local flights within the country to international destinations across the globe, Smart4Us Flight offers comprehensive travel coverage. No destination is too far.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <h3 className="text-xl font-bold text-slate-800 mb-3">🏨 Hotel Reservations</h3>
              <p className="text-gray-600">
                We take care of your accommodation needs by partnering with trusted hotels to secure comfortable, convenient, and affordable stays that match your budget.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <h3 className="text-xl font-bold text-slate-800 mb-3">🛫 Flight Charter Services</h3>
              <p className="text-gray-600">
                Need a private jet or a customized charter flight? Our services offer flexibility, privacy, and convenience for individuals, corporate groups, and special events.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition md:col-span-2">
              <h3 className="text-xl font-bold text-slate-800 mb-3">🛡️ Escort Duty Services</h3>
              <p className="text-gray-600">
                We provide professional escort and accompaniment services for VIPs, corporate executives, dignitaries, and special guests. Our trained personnel ensure safety, comfort, and peace of mind throughout the journey.
              </p>
            </div>

          </div>
        </div>

        {/* WHY CHOOSE US */}
        <div className="mb-16 bg-sky-50 p-8 rounded-2xl">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">Why Choose Smart4Us Flight?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-lg text-gray-700">
            <div className="flex items-center gap-3"><span className="text-green-500">✅</span> Comprehensive travel solutions</div>
            <div className="flex items-center gap-3"><span className="text-green-500">✅</span> Local and international coverage</div>
            <div className="flex items-center gap-3"><span className="text-green-500">✅</span> Customer-focused approach</div>
            <div className="flex items-center gap-3"><span className="text-green-500">✅</span> Professional and experienced team</div>
            <div className="flex items-center gap-3"><span className="text-green-500">✅</span> Trusted hotel and charter partnerships</div>
            <div className="flex items-center gap-3"><span className="text-green-500">✅</span> VIP escort and special assistance</div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">Let's Fly Together</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Your journey begins with Smart4Us Flight. Contact us today and let us make your next trip smart, smooth, and stress-free.
          </p>
          <Link 
            href="/#form" 
            className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-4 px-10 rounded-full transition shadow-lg text-lg inline-block"
          >
            Book a Flight Now
          </Link>
        </div>

      </section>
    </div>
  );
}