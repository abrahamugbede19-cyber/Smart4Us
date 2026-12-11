"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import FlightForm from "./FlightForm";
import Navbar from "./components/Navbar";

export default function Home() {
  const phoneNumber = "2347069150984";

  // --- VIDEO SLIDESHOW LOGIC ---
  const [currentVideo, setCurrentVideo] = useState(0);
  const videos = ["/video1.mp4", "/video2.mp4", "/video3.mp4"]; 

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentVideo((prev) => (prev + 1) % videos.length);
    }, 7000); 
    return () => clearInterval(timer);
  }, [videos.length]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800 flex flex-col">
      
      {/* LOGO HEADER (Reduced spacing) */}
      <div className="bg-white py-2 px-6 shadow-sm flex justify-center md:justify-start items-center">
         <Link href="/">
           <Image 
             src="/logo.png" 
             alt="Smart4Us Logo" 
             width={120} // Reduced width from 160 to 120
             height={40} // Reduced height
             className="object-contain"
             priority 
           />
         </Link>
      </div>

      <Navbar />

      {/* HERO WITH ROTATING VIDEOS (Moderate Size) */}
      <section className="relative h-56 md:h-72 flex items-center justify-center text-center overflow-hidden">
        
        {/* The Video - Added object-center to keep the subject in the middle */}
        <video
          key={currentVideo} 
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover object-center z-0"
        >
          <source src={videos[currentVideo]} type="video/mp4" />
        </video>
        
        {/* Lighter Dark Overlay so the video is more visible */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/40 z-10"></div>

        {/* Text Content (Reduced sizes slightly so it doesn't cover the whole video) */}
        <div className="relative z-20 text-white px-4 max-w-3xl mx-auto mt-4">
          <h2 className="text-2xl md:text-4xl font-extrabold mb-3 tracking-tight drop-shadow-lg">
            Book Your Next Flight <span className="text-sky-400">with Ease</span>
          </h2>
          <p className="text-xs md:text-sm text-gray-100 max-w-lg mx-auto drop-shadow-md">
            We find the best deals on domestic and international flights.
            Fill in your details below and get a quote instantly via WhatsApp.
          </p>
        </div>
      </section>

      {/* FORM SECTION */}
      <section className="px-4 -mt-8 pb-16 relative z-30 flex-grow">
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-2xl max-w-3xl mx-auto border border-gray-100">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-slate-800">Request a Flight Quote</h3>
            <p className="text-gray-500 text-sm mt-1">Fields marked <span className="text-red-500">*</span> are required.</p>
          </div>
          
          <FlightForm phoneNumber={phoneNumber} />
        </div>
      </section>

      {/* FOOTER (Sky Blue) */}
      <footer className="bg-sky-500 text-white py-10">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-xl font-bold mb-2">Smart4Us Flight</h3>
          <p className="text-sm mb-1 text-sky-100">A brand of SMART TECH AND ENERGY SOLUTION 4US LTD</p>
          <p className="text-sm mb-4 text-sky-100">RC Number: 7366411 | Lagos State, Nigeria</p>
          <p className="text-sm mb-2">
            Email: <a href="mailto:SMART.4US@YAHOO.COM" className="hover:text-sky-200 font-semibold underline">SMART.4US@YAHOO.COM</a>
          </p>
          <p className="text-sm">
            Phone/WhatsApp: <a href={`https://wa.me/${phoneNumber}`} className="hover:text-sky-200 font-semibold underline">+{phoneNumber}</a>
          </p>
          <div className="mt-6 pt-4 border-t border-sky-400 text-xs text-sky-100">
            © {new Date().getFullYear()} SMART TECH AND ENERGY SOLUTION 4US LTD. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}