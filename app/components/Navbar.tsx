"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-sky-500 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Logo / Brand Name */}
        <Link href="/" className="text-2xl font-extrabold tracking-tight">
          Smart4Us Flight
        </Link>

        {/* Navigation Links */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-8 text-sm font-semibold">
          <Link href="/" className="hover:text-sky-200 transition-colors">Home</Link>
          <Link href="/about" className="hover:text-sky-200 transition-colors">About Us</Link>
          <Link href="/services" className="hover:text-sky-200 transition-colors">Services</Link>
          <Link href="/contact" className="hover:text-sky-200 transition-colors">Contact</Link>
        </div>
        
      </div>
    </nav>
  );
}