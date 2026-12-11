import FlightForm from "./FlightForm";
import { DOMESTIC_AIRPORTS, INTERNATIONAL_AIRPORTS } from "../data/airports";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Smart4Us Flight — Domestic & International Flight Booking Nigeria",
  description: "Book flights from Lagos, Abuja, Kano, Port Harcourt, Enugu, Uyo and more. Domestic and international flight deals via WhatsApp.",
  keywords: ["Nigeria flights", "Lagos flights", "Abuja flights", "international flights Nigeria", "Smart4Us Flight"],
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
};

export default function Home() {
  const phoneNumber = "2347069150984";
  const allAirports = [...DOMESTIC_AIRPORTS, ...INTERNATIONAL_AIRPORTS];
  const uniqueAirports = Array.from(new Map(allAirports.map((a: any) => [a.code, a])).values());

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: "Smart4Us Flight",
    legalName: "SMART TECH AND ENERGY SOLUTION 4US LTD",
    identifier: "RC 7366411",
    email: "SMART.4US@YAHOO.COM",
    telephone: "+2347069150984",
    address: { "@type": "PostalAddress", addressRegion: "Lagos", addressCountry: "NG" },
    areaServed: uniqueAirports.map((a: any) => ({
      "@type": "Airport",
      name: a.name,
      address: a.address,
    })),
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      
      {/* TOP NAVBAR */}
      <Navbar />

      {/* HEADER WITH LOGO */}
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="container mx-auto px-6 py-3 flex justify-between items-center">
          <div className="flex items-center gap-4">
            {/* LOGO */}
            <img 
              src="/logo.png" 
              alt="Smart4Us Flight Logo" 
              style={{ width: "120px", height: "auto", maxHeight: "45px", objectFit: "contain" }} 
            />
            <h1 className="text-xl font-bold text-gray-800 hidden md:block">Smart4Us Flight</h1>
          </div>
          <a
            href={`https://wa.me/${phoneNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-full font-semibold transition shadow-lg text-sm"
          >
            Chat on WhatsApp
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="bg-slate-900 text-white py-20 px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
          Book Your Next Flight <span className="text-blue-500">with Ease</span>
        </h2>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-gray-300">
          We find the best deals on domestic and international flights. 
          Fill in your details below and get a quote instantly via WhatsApp.
        </p>
      </section>

      {/* FORM SECTION */}
      <section className="px-4 -mt-12 pb-20">
        <div className="bg-white p-6 md:p-10 rounded-2xl shadow-2xl max-w-4xl mx-auto border border-gray-100">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-800">Request a Flight Quote</h3>
            <p className="text-gray-500 text-sm mt-2">Fields marked <span className="text-red-500">*</span> are required.</p>
          </div>
          
          {/* RENDER THE FORM */}
          <FlightForm phoneNumber={phoneNumber} />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-gray-400 py-12">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-xl font-bold text-white mb-2">Smart4Us Flight</h3>
          <p className="text-sm mb-1">A brand of SMART TECH AND ENERGY SOLUTION 4US LTD</p>
          <p className="text-sm mb-6">RC Number: 7366411 | Lagos State, Nigeria</p>
          <p className="text-sm mb-2">
            Email: <a href="mailto:SMART.4US@YAHOO.COM" className="text-blue-400 hover:text-blue-300">SMART.4US@YAHOO.COM</a>
          </p>
          <p className="text-sm">
            Phone/WhatsApp: <a href={`https://wa.me/${phoneNumber}`} className="text-blue-400 hover:text-blue-300">+{phoneNumber}</a>
          </p>
          <div className="mt-8 pt-6 border-t border-slate-800 text-xs text-slate-500">
            © {new Date().getFullYear()} SMART TECH AND ENERGY SOLUTION 4US LTD. All rights reserved.
          </div>
        </div>
      </footer>

      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </div>
  );
}