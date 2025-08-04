// app/page.tsx

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 py-4 bg-white shadow-md fixed w-full top-0 z-20">
        <div className="text-xl font-bold text-red-600">TravelX</div>
        <div className="space-x-6">
          <a href="/" className="text-gray-700 hover:text-red-600">Home</a>
          <a href="/tour" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-red-600">Tour</a>
          <a href="/about-us" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-red-600">About Us</a>
          <a href="/login" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-red-600">Login</a>
          <a href="/signin" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-red-600">Sign Up</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-[url('/hero.jpg')] bg-cover bg-center h-screen text-white pt-20">
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
          <h1 className="text-5xl font-bold drop-shadow-lg">Explore the World with Us</h1>
          <p className="mt-4 text-xl drop-shadow-md max-w-xl">Discover unforgettable destinations, seamless bookings, and curated travel experiences.</p>
          <a href="/tour" target="_blank" rel="noopener noreferrer" className="mt-6 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full text-lg transition">
            View Tours
          </a>
        </div>
      </section>

      {/* ... you can keep your features section here ... */}
    </main>
  );
}
