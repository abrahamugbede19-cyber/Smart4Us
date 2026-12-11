export default function ContactPage() {
  return (
    <div className="container mx-auto px-6 py-20 text-center">
      <h1 className="text-4xl font-bold text-slate-800 mb-6">Contact Us</h1>
      <p className="text-lg text-gray-600 mb-2">Email: SMART.4US@YAHOO.COM</p>
      <p className="text-lg text-gray-600 mb-6">Phone/WhatsApp: +2347069150984</p>
      <a 
        href="https://wa.me/2347069150984" 
        target="_blank"
        className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full font-bold transition"
      >
        Chat on WhatsApp
      </a>
    </div>
  );
}