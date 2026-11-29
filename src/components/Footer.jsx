
import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="bg-gray-900 text-white mt-15">

            <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">


                <div>
                    <h2 className="text-2xl font-bold text-orange-500">
                        ShopEase
                    </h2>

                    <p className="text-gray-400 mt-4 text-sm leading-6">
                        Your one-stop destination for quality products
                        at the best prices. Shop smart, shop easy!
                    </p>
                </div>


                <div>
                    <h3 className="font-semibold text-lg mb-4">
                        Quick Links
                    </h3>

                    <ul className="space-y-3 text-gray-400 text-sm">
                        <li>
                            <Link to="/" className="hover:text-orange-500 transition">
                                Home
                            </Link>
                        </li>

                        <li>
                            <Link to="/products" className="hover:text-orange-500 transition">
                                Products
                            </Link>
                        </li>

                        <li>
                            <Link to="/wishlist" className="hover:text-orange-500 transition">
                                Wishlist
                            </Link>
                        </li>

                        <li>
                            <Link to="/cart" className="hover:text-orange-500 transition">
                                Cart
                            </Link>
                        </li>
                    </ul>
                </div>


                <div>
                    <h3 className="font-semibold text-lg mb-4">
                        Customer Support
                    </h3>

                    <ul className="space-y-3 text-gray-400 text-sm">
                        <li>
                            <Link to="/contact" className="hover:text-orange-500 transition">
                                Contact Us
                            </Link>
                        </li>

                        <li>
                            <Link to="/faq" className="hover:text-orange-500 transition">
                                FAQs
                            </Link>
                        </li>

                        <li>
                            <Link to="/shipping" className="hover:text-orange-500 transition">
                                Shipping Policy
                            </Link>
                        </li>

                        <li>
                            <Link to="/returns" className="hover:text-orange-500 transition">
                                Return Policy
                            </Link>
                        </li>
                    </ul>
                </div>


                <div>
                    <h3 className="font-semibold text-lg mb-4">
                        Stay Updated
                    </h3>

                    <p className="text-gray-400 text-sm mb-4 leading-6">
                        Subscribe to get updates about new products,
                        latest offers and exclusive deals.
                    </p>

                    <div className="flex">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full min-w-0 px-3 py-2 rounded-l-md bg-amber-50 text-black outline-none text-sm"
                        />

                        <button
                            type="button"
                            className="bg-orange-500 px-4 rounded-r-md hover:bg-orange-600 transition text-sm font-medium"
                        >
                            Join
                        </button>
                    </div>
                </div>

            </div>


            <div className="border-t border-gray-700 py-5 px-6">
                <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">

                    <p className="text-gray-400 text-sm">
                        © 2026 ShopEase. All rights reserved.
                    </p>

                    <p className="text-gray-400 text-sm">
                        Made with ❤️ for smarter shopping.
                    </p>

                </div>
            </div>

        </footer>
    );
}

export default Footer;
