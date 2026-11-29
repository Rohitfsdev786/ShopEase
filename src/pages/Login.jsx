// import { useState } from "react";
// import { Link } from "react-router-dom";

// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!email || !password) {
//       setError("Email aur password dono bharo");
//       return;
//     }

//     if (password.length < 6) {
//       setError("Password kam se kam 6 characters ka hona chahiye");
//       return;
//     }

//     setError("");
//     console.log("Login data:", { email, password });
//   };

//   return (
//     <div className="min-h-[80vh] flex items-center justify-center bg-gray-100 px-4 py-12">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8"
//       >
//         <h1 className="text-3xl font-bold text-gray-900 text-center">
//           Welcome Back
//         </h1>
//         <p className="text-gray-500 text-center mt-2 mb-8">
//           ShopEase me login karo
//         </p>

//         {error && (
//           <p className="bg-red-50 text-red-600 text-sm rounded-lg px-4 py-3 mb-5">
//             {error}
//           </p>
//         )}

//         <label className="block text-sm font-medium text-gray-700 mb-1">
//           Email
//         </label>
//         <input
//           type="email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           placeholder="you@example.com"
//           className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-5 outline-none focus:border-blue-600"
//         />

//         <label className="block text-sm font-medium text-gray-700 mb-1">
//           Password
//         </label>
//         <input
//           type="password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           placeholder="Kam se kam 6 characters"
//           className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-6 outline-none focus:border-blue-600"
//         />

//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
//         >
//           Login
//         </button>

//         <p className="text-center text-sm text-gray-500 mt-6">
//           Account nahi hai?{" "}
//           <Link to="/register" className="text-blue-600 font-semibold">
//             Sign up
//           </Link>
//         </p>
//       </form>
//     </div>
//   );
// }

// export default Login;


import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ShoppingBag,
  Truck,
  ShieldCheck,
} from "lucide-react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter your email and password");
      return;
    }

    if (password.length < 6) {
      setError("Please enter 6 digits password");
      return;
    }

    setError("");
    console.log("Login data:", { email, password });
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 bg-linear-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="w-full max-w-4xl grid md:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl">

        <div className="hidden md:flex flex-col justify-center bg-linear-to-br from-blue-600 to-indigo-700 text-white p-10">
          <div className="flex items-center gap-3">
            <ShoppingBag size={32} />
            <span className="text-3xl font-bold">ShopEase</span>
          </div>

          <h2 className="text-3xl font-bold mt-10 leading-snug">
            Shop smart,
            <br />
            shop easy.
          </h2>
          <p className="text-blue-100 mt-4">
            Login or explore your cart, wishlist and orders in one place
           
          </p>

          <div className="mt-10 space-y-4">
            <div className="flex items-center gap-3">
              <Truck size={22} className="text-amber-300" />
              <span>Free delivery on orders above ₹499</span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck size={22} className="text-amber-300" />
              <span>100% secure payments</span>
            </div>
          </div>
        </div>

       
        <form onSubmit={handleSubmit} className="bg-white p-8 sm:p-10">
          <h1 className="text-3xl font-bold text-gray-900">Welcome Back 👋</h1>
          <p className="text-gray-500 mt-2 mb-8">
           Login for best experience
          </p>

          {error && (
            <p className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3 mb-5">
              {error}
            </p>
          )}

        
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <div className="relative mb-5">
            <Mail
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder=" enter your email"
              className="w-full border border-gray-300 rounded-xl pl-11 pr-4 py-3 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
            />
          </div>

          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <div className="relative mb-3">
            <Lock
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="enter your Password"
              className="w-full border border-gray-300 rounded-xl pl-11 pr-12 py-3 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <div className="text-right mb-6">
            <a href="#" className="text-sm text-blue-600 hover:underline">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold shadow-lg shadow-blue-600/30 hover:bg-blue-700 hover:-translate-y-0.5 transition"
          >
            Login
          </button>

          <p className="text-center text-sm text-gray-500 mt-6">
            Account nahi hai?{" "}
            <Link to="/register" className="text-blue-600 font-semibold hover:underline">
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;