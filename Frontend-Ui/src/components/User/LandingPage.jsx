
import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#f7f6ff] overflow-hidden">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 md:px-12 py-6">
        <Link to="/" className="text-3xl font-black text-indigo-950">
          EMC<span className="text-violet-600">.</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-600">
          <a href="#discover" className="hover:text-violet-600">Discover</a>
          <a href="#features" className="hover:text-violet-600">Why EMC?</a>
          <a href="#account" className="hover:text-violet-600">Account</a>
        </div>

        <Link
          to="/login"
          className="bg-indigo-950 text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-violet-700 transition"
        >
          Sign In ↗
        </Link>
      </nav>

      {/* Hero Section */}
      <main
        id="discover"
        className="grid lg:grid-cols-2 gap-12 items-center px-6 md:px-16 py-10 lg:py-16"
      >

        {/* Left Content */}
        <section className="max-w-xl">
          <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 rounded-full px-4 py-2 text-sm font-bold mb-7">
            <span>✦</span>
            YOUR NEW SHOPPING DESTINATION
          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-[1.08] text-indigo-950">
            Shopping
            <br />
            made
            <span className="text-violet-600"> exciting.</span>
          </h1>

          <p className="text-gray-500 text-lg leading-8 mt-7 max-w-md">
            Discover products you love, enjoy a seamless shopping
            experience, and make every purchase special.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-9">
            <Link
              to="/signup"
              className="px-8 py-4 rounded-full bg-violet-600 text-white font-bold shadow-xl shadow-violet-300 hover:bg-indigo-950 hover:-translate-y-1 transition duration-300"
            >
              Start Shopping →
            </Link>

            <Link
              to="/login"
              className="px-8 py-4 rounded-full border-2 border-indigo-950 text-indigo-950 font-bold hover:bg-indigo-950 hover:text-white transition duration-300"
            >
              Explore Store
            </Link>
          </div>

          {/* Small Features */}
          <div
            id="features"
            className="flex flex-wrap gap-7 mt-12 pt-8 border-t border-gray-200"
          >
            <div>
              <p className="text-2xl">🚚</p>
              <p className="font-bold text-indigo-950 mt-2">Fast Delivery</p>
              <p className="text-xs text-gray-500 mt-1">Quick & reliable</p>
            </div>

            <div>
              <p className="text-2xl">🔒</p>
              <p className="font-bold text-indigo-950 mt-2">Safe Checkout</p>
              <p className="text-xs text-gray-500 mt-1">Secure payments</p>
            </div>

            <div>
              <p className="text-2xl">💎</p>
              <p className="font-bold text-indigo-950 mt-2">Quality Picks</p>
              <p className="text-xs text-gray-500 mt-1">Made for you</p>
            </div>
          </div>
        </section>

        {/* Right Visual Section */}
        <section className="relative min-h-[480px] md:min-h-[570px] flex items-center justify-center">

          {/* Background Circle */}
          <div className="absolute w-[330px] h-[330px] md:w-[460px] md:h-[460px] rounded-full bg-gradient-to-br from-violet-200 via-indigo-200 to-pink-200"></div>

          {/* Main Product Showcase */}
          <div className="relative z-10 w-64 h-80 md:w-80 md:h-[400px] bg-white rounded-[2rem] shadow-2xl rotate-[-5deg] overflow-hidden hover:rotate-0 transition duration-500">
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
              alt="Featured sneaker"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 inset-x-0 bg-white/90 backdrop-blur-md p-5">
              <p className="text-xs text-violet-600 font-bold">FEATURED COLLECTION</p>
              <h2 className="text-xl font-black text-indigo-950">Style that moves.</h2>
            </div>
          </div>

          {/* Floating Card 1 */}
          <div className="absolute top-10 right-0 md:right-5 z-20 bg-white p-4 rounded-2xl shadow-xl rotate-6 hover:rotate-0 transition duration-300">
            <span className="text-4xl">⌚</span>
            <p className="font-bold text-indigo-950 text-sm mt-2">Smart Style</p>
            <p className="text-xs text-gray-400">Everyday essentials</p>
          </div>

          {/* Floating Card 2 */}
          <div className="absolute bottom-12 left-0 md:left-2 z-20 bg-white p-4 rounded-2xl shadow-xl -rotate-6 hover:rotate-0 transition duration-300">
            <span className="text-4xl">🎧</span>
            <p className="font-bold text-indigo-950 text-sm mt-2">Tech Collection</p>
            <p className="text-xs text-gray-400">Discover more</p>
          </div>

          {/* Discount Badge */}
          <div className="absolute top-20 left-2 md:left-8 z-20 w-20 h-20 rounded-full bg-orange-400 text-white flex flex-col items-center justify-center rotate-12 shadow-lg">
            <span className="text-xs font-bold">SPECIAL</span>
            <span className="text-xl font-black">DEAL</span>
          </div>

        </section>
      </main>

      {/* Bottom Account Section */}
      <section
        id="account"
        className="mx-6 md:mx-16 mb-10 rounded-3xl bg-indigo-950 text-white p-7 md:p-10 flex flex-col md:flex-row justify-between items-center gap-6"
      >
        <div>
          <p className="text-violet-300 text-sm font-bold">STORE MANAGEMENT</p>
          <h2 className="text-2xl font-bold mt-2">Are you a store administrator?</h2>
          <p className="text-gray-300 text-sm mt-2">
            Access your dashboard and manage your store.
          </p>
        </div>

        <Link
          to="/admin-login"
          className="whitespace-nowrap bg-white text-indigo-950 px-7 py-4 rounded-full font-bold hover:bg-violet-200 transition"
        >
          Admin Portal ↗
        </Link>
      </section>

      <footer className="text-center text-gray-400 text-sm pb-7">
        © 2026 EMC Shop. Made for a better shopping experience.
      </footer>

    </div>
  );
};

export default LandingPage;
