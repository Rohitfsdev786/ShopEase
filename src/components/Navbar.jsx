
import { Link } from "react-router-dom";
import { ShoppingCart, Heart, Search, User } from "lucide-react";

function Navbar() {
  return (
    
<nav className="sticky top-0 z-50 w-full bg-slate-900/95 backdrop-blur border-b border-slate-800 shadow-lg px-8 py-4">
       <div className="max-w-7xl mx-auto flex items-center justify-between">

   
        <Link to="/" className="text-2xl font-bold text-white">
          Shop<span className="text-blue-400">Ease</span>
          <span className="text-amber-400"></span>
        </Link>

     
        <div className="flex items-center bg-gray-100 rounded-lg px-4 py-2 w-96">
          <Search size={20} className="text-gray-500" />

          <input
            type="text"
            placeholder="Search products..."
            className="bg-transparent outline-none px-3 w-full"
          />
        </div>

       
        <div className="flex items-center gap-6">

          <Link to="/products" className="text-white hover:text-blue-600">
            Products
          </Link>

          <Link to="/wishlist" className="text-white hover:text-blue-600">
            <Heart size={22} />
          </Link>

          <Link to="/cart" className="text-white hover:text-blue-600">
            <ShoppingCart size={22} />
          </Link>

          <Link
            to="/login"
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            <User size={18} />
            Login
          </Link>
  
        </div>
  
      </div>
    
    </nav>
  );
}

export default Navbar;
