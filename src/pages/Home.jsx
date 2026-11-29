
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  Headphones,
  RefreshCw
} from "lucide-react";

import heroImage from "../assets/hero.jpg";

function Home() {
  return (
    <div className="bg-white">

      <section
        className="relative px-6 py-20 md:py-28 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >

        <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">


          <div>

            <span className="inline-block bg-white text-blue-600 px-5 py-3 rounded-full text-sm font-semibold shadow-sm">
              New Collection 2026
            </span>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mt-8 leading-tight">
              Discover Your
              <span className="text-blue-600"> Style</span>
              <br />
              With ShopEase
            </h1>

            <p className="text-gray-800 mt-6 text-lg leading-relaxed font-medium">
              Explore our latest collection of premium products.
              Find everything you need at the best prices.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">

              <Link
                to="/products"
                className="bg-blue-600 text-white px-7 py-3 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition shadow-md"
              >
                Shop Now
                <ArrowRight size={20} />
              </Link>

              <Link
                to="/products"
                className="border-2 border-gray-900 text-gray-900 px-7 py-3 rounded-lg hover:bg-gray-900 hover:text-white transition"
              >
                Explore
              </Link>

            </div>

          </div>




          <div className="flex justify-center">

            <div className="bg-white/20 backdrop-blur-md border border-white/40 rounded-3xl p-12 text-center shadow-xl">

              <div className="text-8xl md:text-9xl">
                🛍️
              </div>

              <h2 className="text-3xl font-bold text-white mt-5 drop-shadow-md">
                Shop Smarter
              </h2>

              <p className="text-white mt-2 font-medium drop-shadow-md">
                Live Better
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="flex justify-between items-center mb-10">

          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Shop By Category
            </h2>

            <p className="text-gray-500 mt-2">
              Explore our popular categories
            </p>
          </div>

          <Link
            to="/products"
            className="text-blue-600 font-semibold flex items-center gap-2 hover:text-blue-800 transition"
          >
            View All
            <ArrowRight size={18} />
          </Link>

        </div>


        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {[
            { name: "Electronics", emoji: "🎧", color: "bg-blue-100" },
            { name: "Fashion", emoji: "👕", color: "bg-pink-100" },
            { name: "Accessories", emoji: "⌚", color: "bg-yellow-100" },
            { name: "Home & Living", emoji: "🏠", color: "bg-green-100" }
          ].map((category) => (

            <Link
              to="/products"
              key={category.name}
              className={`${category.color} rounded-2xl p-8 text-center hover:shadow-lg hover:-translate-y-1 transition duration-300`}
            >

              <div className="text-5xl mb-4">
                {category.emoji}
              </div>

              <h3 className="font-semibold text-gray-800">
                {category.name}
              </h3>

            </Link>

          ))}

        </div>

      </section>


      {/* Why Choose ShopEase */}
      

      <section className="bg-linear-to-br from-blue-600 to-indigo-700 py-20 px-6">

        <div className="max-w-7xl mx-auto">

          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-14">
            Why Choose Shop<span className="text-amber-300">Ease</span>?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            <Feature
              icon={<Truck size={28} />}
              title="Free Delivery"
              description="On orders above ₹999"
            />

            <Feature
              icon={<ShieldCheck size={28} />}
              title="Secure Payment"
              description="Safe shopping experience"
            />

            <Feature
              icon={<Headphones size={28} />}
              title="24/7 Support"
              description="We are here to help"
            />

            <Feature
              icon={<RefreshCw size={28} />}
              title="Easy Returns"
              description="Hassle-free returns"
            />

          </div>

        </div>

      </section>

    </div>
  );
}


function Feature({ icon, title, description }) {

  return (
    <div className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-center transition duration-300 hover:-translate-y-2 hover:bg-white/15 hover:shadow-2xl">

      <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-amber-400 text-slate-900 flex items-center justify-center shadow-lg transition duration-300 group-hover:scale-110">
        {icon}
      </div>

      <h3 className="font-bold text-white text-lg">
        {title}
      </h3>

      <p className="text-blue-100 text-sm mt-2">
        {description}
      </p>
 </div>
  );
}

export default Home; 