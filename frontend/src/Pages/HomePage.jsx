
// import React from "react";
// import { Link } from "react-router-dom";
// import {
//   FaSearch,
//   FaShoppingCart,
//   FaStar,
//   FaMapMarkerAlt,
//   FaArrowRight,
// } from "react-icons/fa";

// const HomePage = () => {
//   const categories = [
//     { name: "Burger", icon: "🍔" },
//     { name: "Pizza", icon: "🍕" },
//     { name: "Biryani", icon: "🍛" },
//     { name: "Sandwich", icon: "🥪" },
//     { name: "Dessert", icon: "🍰" },
//     { name: "Drinks", icon: "🥤" },
//   ];

//   const foods = [
//     {
//       id: 1,
//       name: "Cheese Burger",
//       category: "Burger",
//       price: 149,
//       rating: 4.8,
//       time: "20 min",
//       image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
//     },
//     {
//       id: 2,
//       name: "Italian Pizza",
//       category: "Pizza",
//       price: 299,
//       rating: 4.9,
//       time: "30 min",
//       image: "https://www.shutterstock.com/image-photo/freshly-baked-pepperoni-pizza-melted-260nw-2748807737.jpg",
//     },
//     {
//       id: 3,
//       name: "Chicken Biryani",
//       category: "Biryani",
//       price: 199,
//       rating: 4.7,
//       time: "25 min",
//       image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTinmNcqi1PN5qmwlopUQeaUGhNlSC5HplsX2EN9eLF2A&s=10",
//     },
//     {
//       id: 4,
//       name: "Chocolate Cake",
//       category: "Dessert",
//       price: 129,
//       rating: 4.6,
//       time: "15 min",
//       image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-[#fffaf5]">

//       {/* Navbar */}
//       <nav className="bg-white shadow-sm px-6 md:px-12 py-5 flex items-center justify-between">
//         <h1 className="text-3xl font-extrabold text-orange-500">
//           Foodie<span className="text-gray-800">.</span>
//         </h1>

//         <div className="hidden md:flex gap-8 text-gray-600 font-medium">
//           <a href="/" className="text-orange-500">Home</a>
//           <a href="#categories" className="hover:text-orange-500">Categories</a>
//           <a href="#popular" className="hover:text-orange-500">Popular Food</a>
//           <a href="#about" className="hover:text-orange-500">About</a>
//         </div>

//         <div className="flex items-center gap-5">
//           <button className="relative text-gray-700 text-xl">
//             <FaShoppingCart />
//             <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full px-1.5">0</span>
//           </button>

//           <Link
//             to="/signin"
//             className="bg-orange-500 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-orange-600"
//           >
//             Login
//           </Link>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <section className="px-6 md:px-16 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">

//         <div>
//           <span className="bg-orange-100 text-orange-600 px-5 py-2 rounded-full font-semibold text-sm">
//             🍽️ Delicious food, delivered fast
//           </span>

//           <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mt-7 leading-tight">
//             Order Your
//             <span className="text-orange-500"> Favourite </span>
//             Food Anytime.
//           </h1>

//           <p className="text-gray-500 mt-6 text-lg leading-relaxed">
//             Craving something delicious? Explore our menu and get
//             your favourite meals delivered fresh to your doorstep.
//           </p>

//           <div className="mt-8 flex flex-wrap gap-4">
//             <a
//               href="#popular"
//               className="bg-orange-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-orange-600 flex items-center gap-3"
//             >
//               Order Now <FaArrowRight />
//             </a>

//             <a
//               href="#categories"
//               className="border border-orange-500 text-orange-500 px-8 py-4 rounded-xl font-bold hover:bg-orange-50"
//             >
//               Explore Menu
//             </a>
//           </div>

//           <div className="flex gap-8 mt-10">
//             <div>
//               <h3 className="text-2xl font-bold text-gray-900">500+</h3>
//               <p className="text-gray-500 text-sm">Food Items</p>
//             </div>
//             <div>
//               <h3 className="text-2xl font-bold text-gray-900">10k+</h3>
//               <p className="text-gray-500 text-sm">Happy Customers</p>
//             </div>
//             <div>
//               <h3 className="text-2xl font-bold text-gray-900">4.8 ⭐</h3>
//               <p className="text-gray-500 text-sm">Customer Rating</p>
//             </div>
//           </div>
//         </div>

//         <div className="relative">
//           <div className="absolute inset-5 bg-orange-200 rounded-full blur-3xl opacity-50"></div>
//           <img
//             src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900"
//             alt="Delicious food"
//             className="relative w-full rounded-3xl shadow-2xl object-cover h-[420px]"
//           />

//           <div className="absolute bottom-6 left-5 bg-white p-4 rounded-2xl shadow-lg">
//             <p className="font-bold text-gray-800">🔥 Special Offer</p>
//             <p className="text-orange-500 font-semibold">Get 30% OFF</p>
//           </div>
//         </div>
//       </section>

//       {/* Search Bar */}
//       <section className="px-6 md:px-16">
//         <div className="bg-white shadow-lg rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center">
//           <div className="flex items-center gap-3 flex-1 w-full">
//             <FaMapMarkerAlt className="text-orange-500 text-xl" />
//             <input
//               type="text"
//               placeholder="Enter your delivery location"
//               className="w-full outline-none py-2"
//             />
//           </div>

//           <div className="flex items-center gap-3 flex-1 w-full border-t md:border-t-0 md:border-l pt-3 md:pt-0 md:pl-5">
//             <FaSearch className="text-orange-500 text-xl" />
//             <input
//               type="text"
//               placeholder="Search your favourite food..."
//               className="w-full outline-none py-2"
//             />
//           </div>

//           <button className="bg-orange-500 text-white px-8 py-3 rounded-xl font-bold w-full md:w-auto hover:bg-orange-600">
//             Search
//           </button>
//         </div>
//       </section>

//       {/* Categories */}
//       <section id="categories" className="px-6 md:px-16 py-20">
//         <div className="text-center mb-10">
//           <p className="text-orange-500 font-bold">OUR MENU</p>
//           <h2 className="text-3xl md:text-4xl font-extrabold mt-2">
//             Explore Categories
//           </h2>
//           <p className="text-gray-500 mt-3">
//             Choose from a variety of delicious food categories.
//           </p>
//         </div>

//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
//           {categories.map((item) => (
//             <div
//               key={item.name}
//               className="bg-white rounded-2xl p-7 text-center shadow-sm hover:shadow-xl hover:-translate-y-2 transition cursor-pointer"
//             >
//               <div className="text-5xl">{item.icon}</div>
//               <h3 className="font-bold text-gray-800 mt-4">{item.name}</h3>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Popular Foods */}
//       <section id="popular" className="px-6 md:px-16 py-16 bg-orange-50">
//         <div className="flex justify-between items-center mb-10">
//           <div>
//             <p className="text-orange-500 font-bold">OUR SPECIAL</p>
//             <h2 className="text-3xl md:text-4xl font-extrabold mt-2">
//               Popular Food
//             </h2>
//           </div>

//           <a href="#categories" className="text-orange-500 font-bold hidden md:flex items-center gap-2">
//             View All <FaArrowRight />
//           </a>
//         </div>

//         <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
//           {foods.map((food) => (
//             <div
//               key={food.id}
//               className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition"
//             >
//               <img
//                 src={food.image}
//                 alt={food.name}
//                 className="w-full h-52 object-cover"
//               />

//               <div className="p-5">
//                 <div className="flex justify-between items-center">
//                   <span className="text-xs text-orange-500 font-bold bg-orange-50 px-3 py-1 rounded-full">
//                     {food.category}
//                   </span>

//                   <span className="flex items-center gap-1 text-sm font-bold">
//                     <FaStar className="text-yellow-400" />
//                     {food.rating}
//                   </span>
//                 </div>

//                 <h3 className="text-xl font-bold mt-4 text-gray-800">
//                   {food.name}
//                 </h3>

//                 <p className="text-gray-500 text-sm mt-2">
//                   🕒 Delivery in {food.time}
//                 </p>

//                 <div className="flex justify-between items-center mt-5">
//                   <h3 className="text-2xl font-extrabold text-orange-500">
//                     ₹{food.price}
//                   </h3>

//                   <button className="bg-orange-500 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-orange-600">
//                     + Add
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Footer */}
//       <footer id="about" className="bg-gray-900 text-white px-6 md:px-16 py-12">
//         <div className="grid md:grid-cols-3 gap-10">
//           <div>
//             <h2 className="text-3xl font-extrabold text-orange-500">
//               Foodie.
//             </h2>
//             <p className="text-gray-400 mt-4">
//               Fresh food, happy mood! Your favourite meals delivered
//               straight to your doorstep.
//             </p>
//           </div>

//           <div>
//             <h3 className="font-bold text-xl mb-4">Quick Links</h3>
//             <div className="flex flex-col gap-3 text-gray-400">
//               <a href="/">Home</a>
//               <a href="#categories">Categories</a>
//               <a href="#popular">Popular Food</a>
//             </div>
//           </div>

//           <div>
//             <h3 className="font-bold text-xl mb-4">Contact Us</h3>
//             <p className="text-gray-400">Email: support@foodie.com</p>
//             <p className="text-gray-400 mt-2">Phone: +91 9876543210</p>
//           </div>
//         </div>

//         <hr className="border-gray-700 my-8" />

//         <p className="text-center text-gray-500 text-sm">
//           © 2026 Foodie. All rights reserved.
//         </p>
//       </footer>

//     </div>
//   );
// };

// export default HomePage;
