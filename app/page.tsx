"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import FlightForm from "./FlightForm";
import Navbar from "./components/Navbar";

export default function Home() {
  const phoneNumber = "2347069150984";

  // We'll use video2 for the main Hero section as requested
  const heroVideo = "/video2.mp4"; 

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800 flex flex-col">
      
      {/* SPLIT HEADER: Logo on Left, Video on Right */}
      <div className="bg-white flex flex-col md:flex-row items-stretch w-full shadow-sm border-b border-gray-200">
        
        {/* Left Side: Logo */}
        <div className="flex items-center justify-center p-4 md:w-1/3 border-b md:border-b-0 md:border-r border-gray-200">
          <Link href="/">
            <Image 
              src="/logo.png" 
              alt="Smart4Us Logo" 
              width={140} 
              height={45} 
              className="object-contain"
              priority 
            />
          </Link>
        </div>

        {/* Right Side: Static/Flowing Video (video1) */}
        <div className="relative h-28 md:h-auto md:w-2/3 overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute top-0 left-0 w-full h-full object-cover object-center"
          >
            <source src="/video1.mp4" type="video/mp4" />
          </video>
          {/* Subtle Overlay for the header video */}
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="relative z-10 flex items-center justify-center h-full text-white font-semibold text-lg drop-shadow-md">
            Your Journey Starts Here
          </div>
        </div>
      </div>

      <Navbar />

      {/* MAIN HERO WITH VIDEO2 */}
      <section className="relative h-64 md:h-80 flex items-center justify-center text-center overflow-hidden">
        
        {/* The Video (video2) */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover object-center z-0"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        
        {/* Dark Overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10"></div>

        {/* Text Content */}
        <div className="relative z-20 text-white px-4 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight drop-shadow-lg">
            Book Your Next Flight <span className="text-sky-400">with Ease</span>
          </h2>
          <p className="text-sm md:text-lg text-gray-100 max-w-xl mx-auto drop-shadow-md">
            We find the best deals on domestic and international flights.
            Fill in your details below and get a quote instantly via WhatsApp.
          </p>
        </div>
      </section>

      {/* FORM SECTION */}
      <section className="px-4 -mt-10 pb-16 relative z-30 flex-grow">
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