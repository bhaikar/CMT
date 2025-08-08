import React from "react";
import Image from "next/image";
import Link from "next/link";
export default function LandingPage() {
  return (
    <div className="font-sans bg-white min-h-screen">
      {/* NAVBAR */}
      <header className="flex justify-between items-center px-8 py-6 ">
        {/* Logo */}
        <div className="text-2xl font-bold text-black">
          <Link href="/" className="flex items-center space-x-2">
            <Image src="/logo.jpg" alt="TravelX Logo" width={40} height={40} />
            <span className="text-xl font-bold text-red-600">TravelX</span>
          </Link>
        </div>

        {/* Nav Links */}
        <nav className="flex space-x-6 font-medium">
          <a href="#" className="border-b-2 text-black hover:text-gray-600 border-black pb-1">Home</a>
          <a href="#" className="text-gray-600 hover:text-black">Tours</a>
          <a href="#" className="text-gray-600 hover:text-black">About Us</a>
          <input
            type="text"
            placeholder="Search"
            className="px-4 py-1 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-red-400"
          />

        </nav>

        {/* Buttons */}
        <div className="flex space-x-3">
          <button className="text-sm text-black hover:underline">Log in</button>
          <button className="text-sm bg-black text-white px-4 py-2 rounded-full">Sign up</button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative mt-4">
        {/* Hero Image */}
        <Image
          src="/hero.jpg" // replace with your image path
          alt="hero"
          width={1200}
          height={500}
          className="w-[84%] h-[550px] object-cover rounded-3xl mx-auto"
        />

        {/* Text Overlay */}
        <div className="absolute top-1/3 left-[15%] text-white">
          <h1 className="text-5xl font-bold leading-tight">
            Live your dream <br/> destinations.
          </h1>
          <p className="mt-4 text-lg max-w-md">
            Odio eu consectetur ornare congue non enim pellentesque eleifend ipsum.
          </p>
        </div>

        {/* Search Bar */}
        <div className="absolute bottom-[-40px] left-1/2 transform -translate-x-1/2 bg-white rounded-2xl shadow-lg flex justify-between items-center px-6  py-5 w-[75%] h-[90px]">
          {/* Pickup */}
          <div>
            <label className="font-black text-black text-xl">📍Pickup</label>
            <p className="text-gray-500 text-base">Where are you coming from?</p>
          </div>

          {/* Date */}
          <div>
            <label className="font-black text-black text-xl">📅 Date</label>
            <p className="text-gray-500 text-base">Set date</p>
          </div>

          {/* Guests */}
          <div>
            <label className="font-black text-black text-xl">👥 Guests</label>
            <p className="text-gray-500 text-base">2 guests, 1 room</p>
          </div>

          {/* Search Button */}
          <button type="submit" className="bg-black text-white px-5 py-2 rounded-full text-base">
            🔍 Search
          </button>
        </div>
      </section>
      {/* SECTION 2 */}
      <section>
        <div className="absolute top-[92%] left-[40%] text-center">
        <h3 className="text-black text-[40px] font-bold">Top Destination</h3>
        </div>
  
      <div className="grid grid-cols-3 divide-x-3 divide-dashed divide-indigo-500">
  <div className="bg-red-500">01</div>
  <div className="bg-blue-500">02</div>
  <div className="bg-green-500">03</div>
</div>
      </section>
        </div>
    
  );
}
 
