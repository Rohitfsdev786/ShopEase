
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  Headphones,
  RefreshCw
} from "lucide-react";

function Home() {
  return (
    <div className="bg-white">


      <section className="bg-gray-50 px-6 py-20">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

         
          <div>

            <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold">
              New Collection 2026
            </span>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mt-6 leading-tight">
              Discover Your
              <span className="text-blue-600"> Style</span>
              <br />
              With ShopEase
            </h1>

            <p className="text-gray-500 mt-6 text-lg leading-relaxed">
              Explore our latest collection of premium products.
              Find everything you need at the best prices.
            </p>

            <div className="flex gap-4 mt-8">

              <Link
                to="/products"
                className="bg-blue-600 text-white px-7 py-3 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition"
              >
                Shop Now
                <ArrowRight size={20} />
              </Link>

              <Link
                to="/products"
                className="border border-gray-300 px-7 py-3 rounded-lg hover:bg-gray-100 transition"
              >
                Explore
              </Link>

            </div>

          </div>

          
          <div className="relative">

            <div className="bg-blue-100 rounded-3xl h-96 flex items-center justify-center">

              <div className="text-center">
                <div className="text-9xl">🛍️</div>

                <h2 className="text-3xl font-bold text-gray-800 mt-5">
                  Shop Smarter
                </h2>

                <p className="text-gray-500 mt-2">
                  Live Better
                </p>
              </div>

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

          <Link to="/products" className="text-blue-600 font-semibold flex items-center gap-2">
            View All <ArrowRight size={18} />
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


      {/* Why Choose Us */}
      <section className="bg-gray-100 py-16 px-6">

        <div className="max-w-7xl mx-auto">

          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why Choose ShopEase?
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

            <Feature
              icon={<Truck size={30} />}
              title="Free Delivery"
              description="On orders above ₹999"
            />

            <Feature
              icon={<ShieldCheck size={30} />}
              title="Secure Payment"
              description="Safe shopping experience"
            />

            <Feature
              icon={<Headphones size={30} />}
              title="24/7 Support"
              description="We are here to help"
            />

            <Feature
              icon={<RefreshCw size={30} />}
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
    <div className="text-center">

      <div className="text-blue-600 flex justify-center mb-4">
        {icon}
      </div>

      <h3 className="font-bold text-gray-900">
        {title}
      </h3>

      <p className="text-gray-500 text-sm mt-2">
        {description}
      </p>

    </div>
  );
}

export default Home;
