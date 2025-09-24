// import { motion } from 'framer-motion';
// import { useState, useEffect } from "react";
// import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

// const slideUp = {
//   hidden: { opacity: 0, y: 30 },
//   visible: { 
//     opacity: 1, 
//     y: 0,
//     transition: { duration: 0.6, ease: "easeOut" }
//   }
// };

// const SignupPage: React.FC = () => {
  
//   const [form, setForm] = useState({
//     fullName: "",
//     countryCode: "",
//     phone: "",
//     email: "",
//     promoCode: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

//   // Testimonials state
//   const [currentTestimonial, setCurrentTestimonial] = useState(0);
//   const [isAutoPlaying, setIsAutoPlaying] = useState(true);
//   const [visibleIndex, setVisibleIndex] = useState(0);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError(null);
//     setLoading(true);
//     try {
//       // TODO: Replace with API call for OTP sending/verification
//       // await new Promise((r) => setTimeout(r, 800));
//       // alert("OTP sent to your email/phone.");
//       // navigate("/verify-otp");
//     } catch (err) {
//       setError("Something went wrong. Try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleLoginClick = () => {
//     setIsLoginModalOpen(true);
//   };

//   // Testimonials data
  
//    const testimonials = [
//     {
//       name: "Aarav Patel",
//       role: "Software Engineer",
//       image:
//         "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face",
//       text: `"This platform saved me weeks of searching. Instead of browsing hundreds of sites, I got direct access to verified H1B sponsoring companies in minutes. Totally worth the one-time payment!"`,
//     },
//     {
//       name: "Sofia Martinez",
//       role: "Product Designer",
//       image:
//         "https://images.pexels.com/photos/3764013/pexels-photo-3764013.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face",
//       text: `"As an international job seeker, finding verified sponsors was my biggest challenge. This site gave me not only names but also career page links — I landed my first interview within days!"`,
//     },
//     {
//       name: "Rajesh Kumar",
//       role: "Data Scientist",
//       image:
//         "https://images.pexels.com/photos/2586823/pexels-photo-2586823.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face",
//       text: `"The weekly updates keep the company list fresh and relevant. I found several new opportunities that weren't available on other platforms. Highly recommend for anyone serious about their job search!"`,
//     },
//     {
//       name: "Ling Chen",
//       role: "UX Researcher",
//       image:
//         "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face",
//       text: `"The direct career links saved me so much time. No more guessing which portal to use or if a company actually sponsors visas. This service is a game-changer for international professionals!"`,
//     },
//     {
//       name: "Miguel Rodriguez",
//       role: "DevOps Engineer",
//       image:
//         "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face",
//       text: `"For less than the cost of a coffee, I got lifetime access to verified sponsors. The ROI is incredible - I received multiple interview calls within the first week of using this platform!"`,
//     },
//   ];

//   // Animation variants
//   const slideUp = {
//     hidden: { opacity: 0, y: 30 },
//     visible: { 
//       opacity: 1, 
//       y: 0,
//       transition: { duration: 0.6, ease: "easeOut" }
//     }
//   };

//   // Card styles
//   const cardClass = "relative rounded-2xl shadow-lg overflow-hidden";
//   const glow = "absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300";
//   const innerCard = "relative z-10 bg-white";

//   // Extended testimonials for infinite carousel
//   const extendedTestimonials = [...testimonials, ...testimonials, ...testimonials];

//   // Carousel navigation
//   const nextTestimonial = () => {
//     setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
//     setVisibleIndex((prev) => (prev + 1) % testimonials.length);
//     setIsAutoPlaying(false);
//   };

//   const prevTestimonial = () => {
//     setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
//     setVisibleIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
//     setIsAutoPlaying(false);
//   };

//   // Auto-play carousel
//   useEffect(() => {
//     if (!isAutoPlaying) return;

//     const interval = setInterval(() => {
//       setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
//       setVisibleIndex((prev) => (prev + 1) % testimonials.length);
//     }, 5000);

//     return () => clearInterval(interval);
//   }, [isAutoPlaying, testimonials.length]);

//   // Benefits data
//   const benefits = [
//     {
//       title: "Human-Verified Sponsors",
//       description: "We list only companies that explicitly mention H-1B sponsorship in job descriptions.",
//       icon: (
//         <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
//         </svg>
//       )
//     },
//     {
//       title: "Exact Career Links",
//       description: "Open the official career portals directly—no guesswork or fake leads.",
//       icon: (
//         <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
//         </svg>
//       )
//     },
//     {
//       title: "Lifetime Access",
//       description: "One-time $3.99. Updates included as policies and postings change.",
//       icon: (
//         <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
//         </svg>
//       )
//     },
//     {
//       title: "Apply Smarter",
//       description: "Use your time for interviews, not chasing companies that won't sponsor.",
//       icon: (
//         <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
//         </svg>
//       )
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-white text-gray-900">
//       {/* Back link */}
//       <div className="mx-auto w-full max-w-5xl px-4 pt-6">
//         {/* Back button can be added here if needed */}
//       </div>

//       {/* Card */}
//       <div className="mx-auto mt-8 w-full max-w-3xl px-4 pb-12">
//         <div className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.06)]">
//           <div className="p-8 sm:p-12">
//             <h1 className="text-center text-3xl font-extrabold tracking-tight text-gray-900">
//               Create your account
//             </h1>
//             <p className="mt-3 text-center text-base text-gray-500">
//               Join thousands of successful job seekers
//             </p>

//             <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-2xl space-y-6">
//               {/* Full Name */}
//               <div className="space-y-2">
//                 <label
//                   htmlFor="fullName"
//                   className="text-sm font-medium text-gray-700"
//                 >
//                   Full Name
//                 </label>
//                 <input
//                   id="fullName"
//                   name="fullName"
//                   value={form.fullName}
//                   onChange={handleChange}
//                   placeholder="Enter your full name"
//                   required
//                   className="w-full rounded-xl border border-transparent bg-indigo-50/60 px-4 py-3 text-gray-900 placeholder-gray-400 outline-none ring-1 ring-indigo-100 focus:ring-2 focus:ring-indigo-300"
//                 />
//               </div>

//               {/* Country Code + Phone */}
//               <div className="grid grid-cols-3 gap-4">
//                 <div className="col-span-1 space-y-2">
//                   <label
//                     htmlFor="countryCode"
//                     className="text-sm font-medium text-gray-700"
//                   >
//                     Country Code
//                   </label>
//                   <select
//                     id="countryCode"
//                     name="countryCode"
//                     value={form.countryCode}
//                     onChange={handleChange}
//                     required
//                     className="w-full rounded-xl border border-transparent bg-indigo-50/60 px-4 py-3 text-gray-900 outline-none ring-1 ring-indigo-100 focus:ring-2 focus:ring-indigo-300"
//                   >
//                     <option value="">Code</option>
//                     <option value="+1">+1 (US)</option>
//                     <option value="+44">+44 (UK)</option>
//                     <option value="+91">+91 (India)</option>
//                   </select>
//                 </div>
//                 <div className="col-span-2 space-y-2">
//                   <label
//                     htmlFor="phone"
//                     className="text-sm font-medium text-gray-700"
//                   >
//                     Phone Number
//                   </label>
//                   <input
//                     id="phone"
//                     name="phone"
//                     type="tel"
//                     value={form.phone}
//                     onChange={handleChange}
//                     placeholder="Enter phone number"
//                     required
//                     className="w-full rounded-xl border border-transparent bg-indigo-50/60 px-4 py-3 text-gray-900 placeholder-gray-400 outline-none ring-1 ring-indigo-100 focus:ring-2 focus:ring-indigo-300"
//                   />
//                 </div>
//               </div>

//               {/* Email */}
//               <div className="space-y-2">
//                 <label
//                   htmlFor="email"
//                   className="text-sm font-medium text-gray-700"
//                 >
//                   Email ID
//                 </label>
//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   value={form.email}
//                   onChange={handleChange}
//                   placeholder="Enter your email"
//                   required
//                   className="w-full rounded-xl border border-transparent bg-indigo-50/60 px-4 py-3 text-gray-900 placeholder-gray-400 outline-none ring-1 ring-indigo-100 focus:ring-2 focus:ring-indigo-300"
//                 />
//               </div>

//               {/* Info Note */}
//               <p className="rounded-xl bg-purple-50 px-4 py-3 text-sm text-purple-600">
//                 You&apos;ll receive an OTP to verify your account.
//               </p>

//               {/* Error */}
//               {error && <p className="text-sm text-red-600">{error}</p>}

//               {/* Verify Button */}
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-lg font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform focus:ring-4 focus:ring-blue-300 disabled:opacity-70 disabled:cursor-not-allowed"
//               >
//                 {loading ? "Processing..." : "Verify"}
//               </button>

//               {/* Footer */}
//               <p className="text-center text-sm text-gray-600">
//                 Already have an account?{" "}
//                 <button
//                   type="button"
//                   onClick={handleLoginClick}
//                   className="font-medium text-blue-600 hover:text-blue-700"
//                 >
//                   Login
//                 </button>
//               </p>
//             </form>
//           </div>
//         </div>
//       </div>

//       {/* How it works section */}
//       <div className="max-w-7xl mx-auto py-16 px-6">
//         <h2 className="text-3xl font-bold text-center mb-10">How it works</h2>
//         <p className="text-lg text-center mb-12">Three simple steps to access verified H-1B sponsoring companies</p>

//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
//           {/* Card 1 */}
//           <motion.div
//             className="text-center relative transform transition-all duration-300 hover:scale-105 hover:bg-indigo-50 p-6 border border-gray-200 rounded-lg shadow-lg hover:shadow-2xl group cursor-pointer"
//             initial={{ opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.1 }}
//             whileHover={{ 
//               scale: 1.05,
//               y: -5
//             }}
//           >
//             {/* Backlight Glow Effect */}
//             <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-200/0 via-purple-200/0 to-indigo-200/0 group-hover:from-blue-200/20 group-hover:via-purple-200/20 group-hover:to-indigo-200/20 transition-all duration-300 blur-sm group-hover:blur-md opacity-0 group-hover:opacity-100 -z-10" />
            
//             <span className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-green-500 text-white font-bold text-lg w-10 h-10 flex items-center justify-center rounded-full z-20 group-hover:scale-110 group-hover:bg-green-600 transition-all duration-300 shadow-lg">
//               01
//             </span>

//             <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center z-10 mt-6 group-hover:scale-110 transition-transform duration-300">
//               <img src="email.svg" alt="email" className="group-hover:scale-110 transition-transform duration-300" />
//             </div>
//             <h3 className="mt-4 text-xl font-bold group-hover:text-blue-600 transition-colors duration-300">Validate Email</h3>
//             <p className="text-gray-500 mt-2 group-hover:text-gray-700 transition-colors duration-300">
//               Enter your details and confirm with a secure OTP.
//             </p>
//             <div className="h-1 w-16 mx-auto bg-green-200 mt-4 group-hover:bg-green-400 group-hover:w-20 transition-all duration-300" />
//           </motion.div>

//           {/* Card 2 */}
//           <motion.div
//             className="text-center relative transform transition-all duration-300 hover:scale-105 hover:bg-indigo-50 p-6 border border-gray-200 rounded-lg shadow-lg hover:shadow-2xl group cursor-pointer"
//             initial={{ opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.1 }}
//             whileHover={{ 
//               scale: 1.05,
//               y: -5
//             }}
//           >
//             {/* Backlight Glow Effect */}
//             <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-200/0 via-purple-200/0 to-indigo-200/0 group-hover:from-blue-200/20 group-hover:via-purple-200/20 group-hover:to-indigo-200/20 transition-all duration-300 blur-sm group-hover:blur-md opacity-0 group-hover:opacity-100 -z-10" />
            
//             <span className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-green-500 text-white font-bold text-lg w-10 h-10 flex items-center justify-center rounded-full z-20 group-hover:scale-110 group-hover:bg-green-600 transition-all duration-300 shadow-lg">
//               02
//             </span>

//             <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center z-10 mt-6 group-hover:scale-110 transition-transform duration-300">
//               <img src="give-money.svg" alt="payment" className="group-hover:scale-110 transition-transform duration-300" />
//             </div>
//             <h3 className="mt-4 text-xl font-bold group-hover:text-blue-600 transition-colors duration-300">Make Payment</h3>
//             <p className="text-gray-500 mt-2 group-hover:text-gray-700 transition-colors duration-300">
//               Pay once, get lifetime access—no hidden fees.
//             </p>
//             <div className="h-1 w-16 mx-auto bg-green-200 mt-4 group-hover:bg-green-400 group-hover:w-20 transition-all duration-300" />
//           </motion.div>

//           {/* Card 3 */}
//           <motion.div
//             className="text-center relative transform transition-all duration-300 hover:scale-105 hover:bg-indigo-50 p-6 border border-gray-200 rounded-lg shadow-lg hover:shadow-2xl group cursor-pointer"
//             initial={{ opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.1 }}
//             whileHover={{ 
//               scale: 1.05,
//               y: -5
//             }}
//           >
//             {/* Backlight Glow Effect */}
//             <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-200/0 via-purple-200/0 to-indigo-200/0 group-hover:from-blue-200/20 group-hover:via-purple-200/20 group-hover:to-indigo-200/20 transition-all duration-300 blur-sm group-hover:blur-md opacity-0 group-hover:opacity-100 -z-10" />
            
//             <span className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-green-500 text-white font-bold text-lg w-10 h-10 flex items-center justify-center rounded-full z-20 group-hover:scale-110 group-hover:bg-green-600 transition-all duration-300 shadow-lg">
//               03
//             </span>

//             <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center z-10 mt-6 group-hover:scale-110 transition-transform duration-300">
//               <img src="information.svg" alt="directory" className="group-hover:scale-110 transition-transform duration-300" />
//             </div>
//             <h3 className="mt-4 text-xl font-bold group-hover:text-blue-600 transition-colors duration-300">Access H-1B Directory</h3>
//             <p className="text-gray-500 mt-2 group-hover:text-gray-700 transition-colors duration-300">
//               Browse verified companies with direct career links.
//             </p>
//             <div className="h-1 w-16 mx-auto bg-green-200 mt-4 group-hover:bg-green-400 group-hover:w-20 transition-all duration-300" />
//           </motion.div>
//         </div>
//       </div>

//       {/* Benefits Grid Section */}
//       <section className="py-20 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="text-center mb-16">
//             <h2 className="font-bold text-3xl lg:text-4xl mb-4">
//               Why users love this
//             </h2>
//             <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//               Get the competitive edge you need in the H-1B visa application process
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {benefits.map((benefit, index) => (
//               <motion.div 
//                 key={benefit.title}
//                 className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5, delay: index * 0.1 }}
//               >
//                 <div className="w-14 h-14 bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl flex items-center justify-center text-blue-600 mb-4">
//                   {benefit.icon}
//                 </div>
                
//                 <h3 className="font-semibold text-lg mb-3 text-gray-900">
//                   {benefit.title}
//                 </h3>
                
//                 <p className="text-gray-600 text-sm leading-relaxed">
//                   {benefit.description}
//                 </p>
//               </motion.div>
//             ))}
//           </div>
       
//         </div>
//       </section>

      

//               <section id="testimonial" className="py-24 bg-gray-50">
//   <div className="container mx-auto px-6">
//     {/* <p className="text-center text-2xl font-bold tracking-wider uppercase text-purple-700">Testimonials</p>
//      */}
//       <p className="font-bold  text-center text-3xl lg:text-4xl mb-4 text-black">Testimonials</p>

  
//     <motion.h2
//       variants={slideUp}
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, amount: 0.3 }}
//       custom={0}
//       className="text-lg text-gray-600 text-center max-w-2xl mx-auto"
//     >
//       We've earned trust through reviews from real users.
//     </motion.h2>

//     {/* Mobile view - stacked cards */}
//     <div className="lg:hidden space-y-8 mt-10">
//       {testimonials.map((testimonial, idx) => (
//         <motion.div
//           key={idx}
//           variants={slideUp}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.3 }}
//           custom={idx + 1}
//           className={`${cardClass} w-full max-w-md mx-auto`}
//           whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
//         >
//                 <div className={glow} />
//                 <div className={`${innerCard} p-6 bg-white`}>
//                   <div className="flex gap-1 mb-4">
//                     {[...Array(5)].map((_, i) => (
//                       <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
//                     ))}
//                   </div>
//                   <p className="text-gray-700 mb-4">{testimonial.text}</p>
//                   <div className="flex items-center gap-3">
//                     <img src={testimonial.image} alt={testimonial.name} className="w-10 h-10 rounded-full" />
//                     <div>
//                       <div className="font-semibold">{testimonial.name}</div>
//                       <div className="text-sm text-gray-500">{testimonial.role}</div>
//                     </div>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>

//           {/* Desktop view - carousel */}
//           <div className="hidden lg:block mt-14">
//             <div className="relative max-w-6xl mx-auto">
//               <div className="overflow-hidden">
//                 <motion.div
//                   className="flex"
//                   animate={{ x: `-${currentTestimonial * 33.333}%` }}
//                   transition={{ duration: 0.5, ease: "easeInOut" }}
//                 >
//                   {extendedTestimonials.map((testimonial, idx) => (
//                     <div key={idx} className="w-1/3 flex-shrink-0 px-4">
//                       <div className={`${cardClass} group`}>
//                         <div className={glow} />
//                         <div className={`${innerCard} p-6 h-full bg-white`}>
//                           <div className="flex gap-1 mb-4">
//                             {[...Array(5)].map((_, i) => (
//                               <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
//                             ))}
//                           </div>
//                           <p className="text-gray-700 mb-4">{testimonial.text}</p>
//                           <div className="flex items-center gap-3 mt-auto">
//                             <img src={testimonial.image} alt={testimonial.name} className="w-10 h-10 rounded-full" />
//                             <div>
//                               <div className="font-semibold">{testimonial.name}</div>
//                               <div className="text-sm text-gray-500">{testimonial.role}</div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
                    
//                   ))}
                  
//                 </motion.div>
//               </div>

//               {/* Navigation buttons */}
//               <button
//                 onClick={prevTestimonial}
//                 className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
//                 aria-label="Previous testimonial"
//               >
//                 <ChevronLeft className="w-5 h-5" />
//               </button>
//               <button
//                 onClick={nextTestimonial}
//                 className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
//                 aria-label="Next testimonial"
//               >
//                 <ChevronRight className="w-5 h-5" />
//               </button>

//               {/* Indicators */}
//               <div className="flex justify-center mt-8 space-x-2">
//                 {testimonials.map((_, idx) => (
//                   <button
//                     key={idx}
//                     onClick={() => {
//                       setCurrentTestimonial(idx);
//                       setVisibleIndex(idx);
//                       setIsAutoPlaying(false);
//                     }}
//                     className={`w-2 h-2 rounded-full transition-all ${
//                       visibleIndex === idx ? "bg-blue-700 w-6" : "bg-gray-300"
//                     }`}
//                     aria-label={`Go to testimonial ${idx + 1}`}
//                   />
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="flex justify-center items-center h-32">
//       <button className="bg-indigo-600 text-white py-2 px-4 rounded-md shadow-md hover:bg-indigo-700 transition duration-300">
//         User Dashboard
//       </button>
//     </div>
//       </section>
//     </div>
//   );
// };

// export default SignupPage;





import { motion } from 'framer-motion';
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const slideUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const SignupPage: React.FC = () => {
  const navigate = useNavigate();

  //  const handleDashboardClick = () => {
  //   setMobileOpen(false);
  //   if (navigate) navigate("/dashboard");
  // };
  
  const [form, setForm] = useState({
    fullName: "",
    countryCode: "",
    phone: "",
    email: "",
    promoCode: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Testimonials state
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [visibleIndex, setVisibleIndex] = useState(0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      // TODO: Replace with API call for OTP sending/verification
      // await new Promise((r) => setTimeout(r, 800));
      // alert("OTP sent to your email/phone.");
      // navigate("/verify-otp");
    } catch (err) {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLoginClick = () => {
    setIsLoginModalOpen(true);
  };

  const handleDashboardClick = () => {
    navigate('/Dashboard');
  };

  // Testimonials data
  const testimonials = [
    {
      name: "Aarav Patel",
      role: "Software Engineer",
      image:
        "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face",
      text: `"This platform saved me weeks of searching. Instead of browsing hundreds of sites, I got direct access to verified H1B sponsoring companies in minutes. Totally worth the one-time payment!"`,
    },
    {
      name: "Sofia Martinez",
      role: "Product Designer",
      image:
        "https://images.pexels.com/photos/3764013/pexels-photo-3764013.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face",
      text: `"As an international job seeker, finding verified sponsors was my biggest challenge. This site gave me not only names but also career page links — I landed my first interview within days!"`,
    },
    {
      name: "Rajesh Kumar",
      role: "Data Scientist",
      image:
        "https://images.pexels.com/photos/2586823/pexels-photo-2586823.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face",
      text: `"The weekly updates keep the company list fresh and relevant. I found several new opportunities that weren't available on other platforms. Highly recommend for anyone serious about their job search!"`,
    },
    {
      name: "Ling Chen",
      role: "UX Researcher",
      image:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face",
      text: `"The direct career links saved me so much time. No more guessing which portal to use or if a company actually sponsors visas. This service is a game-changer for international professionals!"`,
    },
    {
      name: "Miguel Rodriguez",
      role: "DevOps Engineer",
      image:
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop&crop=face",
      text: `"For less than the cost of a coffee, I got lifetime access to verified sponsors. The ROI is incredible - I received multiple interview calls within the first week of using this platform!"`,
    },
  ];

  // Card styles
  const cardClass = "relative rounded-2xl shadow-lg overflow-hidden";
  const glow = "absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300";
  const innerCard = "relative z-10 bg-white";

  // Extended testimonials for infinite carousel
  const extendedTestimonials = [...testimonials, ...testimonials, ...testimonials];

  // Carousel navigation
  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    setVisibleIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setVisibleIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
      setVisibleIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  // Benefits data
  const benefits = [
    {
      title: "Human-Verified Sponsors",
      description: "We list only companies that explicitly mention H-1B sponsorship in job descriptions.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: "Exact Career Links",
      description: "Open the official career portals directly—no guesswork or fake leads.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
      )
    },
    {
      title: "Lifetime Access",
      description: "One-time $3.99. Updates included as policies and postings change.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      )
    },
    {
      title: "Apply Smarter",
      description: "Use your time for interviews, not chasing companies that won't sponsor.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Back link */}
      <div className="mx-auto w-full max-w-5xl px-4 pt-6">
        {/* Back button can be added here if needed */}
      </div>

      {/* Card */}
      <div className="mx-auto mt-8 w-full max-w-3xl px-4 pb-12">
        <div className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.06)]">
          <div className="p-8 sm:p-12">
            <h1 className="text-center text-3xl font-extrabold tracking-tight text-gray-900">
              Create your account
            </h1>
            <p className="mt-3 text-center text-base text-gray-500">
              Join thousands of successful job seekers
            </p>

            <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-2xl space-y-6">
              {/* Full Name */}
              <div className="space-y-2">
                <label
                  htmlFor="fullName"
                  className="text-sm font-medium text-gray-700"
                >
                  Full Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full rounded-xl border border-transparent bg-indigo-50/60 px-4 py-3 text-gray-900 placeholder-gray-400 outline-none ring-1 ring-indigo-100 focus:ring-2 focus:ring-indigo-300"
                />
              </div>

              {/* Country Code + Phone */}
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-1 space-y-2">
                  <label
                    htmlFor="countryCode"
                    className="text-sm font-medium text-gray-700"
                  >
                    Country Code
                  </label>
                  <select
                    id="countryCode"
                    name="countryCode"
                    value={form.countryCode}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-transparent bg-indigo-50/60 px-4 py-3 text-gray-900 outline-none ring-1 ring-indigo-100 focus:ring-2 focus:ring-indigo-300"
                  >
                    <option value="">Code</option>
                    <option value="+1">+1 (US)</option>
                    <option value="+44">+44 (UK)</option>
                    <option value="+91">+91 (India)</option>
                  </select>
                </div>
                <div className="col-span-2 space-y-2">
                  <label
                    htmlFor="phone"
                    className="text-sm font-medium text-gray-700"
                  >
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    required
                    className="w-full rounded-xl border border-transparent bg-indigo-50/60 px-4 py-3 text-gray-900 placeholder-gray-400 outline-none ring-1 ring-indigo-100 focus:ring-2 focus:ring-indigo-300"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-gray-700"
                >
                  Email ID
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-xl border border-transparent bg-indigo-50/60 px-4 py-3 text-gray-900 placeholder-gray-400 outline-none ring-1 ring-indigo-100 focus:ring-2 focus:ring-indigo-300"
                />
              </div>

              {/* Info Note */}
              <p className="rounded-xl bg-purple-50 px-4 py-3 text-sm text-purple-600">
                You&apos;ll receive an OTP to verify your account.
              </p>

              {/* Error */}
              {error && <p className="text-sm text-red-600">{error}</p>}

              {/* Verify Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-lg font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform focus:ring-4 focus:ring-blue-300 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? "Processing..." : "Verify"}
              </button>

              {/* Footer */}
              <p className="text-center text-sm text-gray-600">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={handleLoginClick}
                  className="font-medium text-blue-600 hover:text-blue-700"
                >
                  Login
                </button>
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* How it works section */}
      <div className="max-w-7xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">How it works</h2>
        <p className="text-lg text-center mb-12">Three simple steps to access verified H-1B sponsoring companies</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
          {/* Card 1 */}
          <motion.div
            className="text-center relative transform transition-all duration-300 hover:scale-105 hover:bg-indigo-50 p-6 border border-gray-200 rounded-lg shadow-lg hover:shadow-2xl group cursor-pointer"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.1 }}
            whileHover={{ 
              scale: 1.05,
              y: -5
            }}
          >
            {/* Backlight Glow Effect */}
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-200/0 via-purple-200/0 to-indigo-200/0 group-hover:from-blue-200/20 group-hover:via-purple-200/20 group-hover:to-indigo-200/20 transition-all duration-300 blur-sm group-hover:blur-md opacity-0 group-hover:opacity-100 -z-10" />
            
            <span className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-green-500 text-white font-bold text-lg w-10 h-10 flex items-center justify-center rounded-full z-20 group-hover:scale-110 group-hover:bg-green-600 transition-all duration-300 shadow-lg">
              01
            </span>

            <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center z-10 mt-6 group-hover:scale-110 transition-transform duration-300">
              <img src="email.svg" alt="email" className="group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h3 className="mt-4 text-xl font-bold group-hover:text-blue-600 transition-colors duration-300">Validate Email</h3>
            <p className="text-gray-500 mt-2 group-hover:text-gray-700 transition-colors duration-300">
              Enter your details and confirm with a secure OTP.
            </p>
            <div className="h-1 w-16 mx-auto bg-green-200 mt-4 group-hover:bg-green-400 group-hover:w-20 transition-all duration-300" />
          </motion.div>

          {/* Card 2 */}
          <motion.div
            className="text-center relative transform transition-all duration-300 hover:scale-105 hover:bg-indigo-50 p-6 border border-gray-200 rounded-lg shadow-lg hover:shadow-2xl group cursor-pointer"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.1 }}
            whileHover={{ 
              scale: 1.05,
              y: -5
            }}
          >
            {/* Backlight Glow Effect */}
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-200/0 via-purple-200/0 to-indigo-200/0 group-hover:from-blue-200/20 group-hover:via-purple-200/20 group-hover:to-indigo-200/20 transition-all duration-300 blur-sm group-hover:blur-md opacity-0 group-hover:opacity-100 -z-10" />
            
            <span className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-green-500 text-white font-bold text-lg w-10 h-10 flex items-center justify-center rounded-full z-20 group-hover:scale-110 group-hover:bg-green-600 transition-all duration-300 shadow-lg">
              02
            </span>

            <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center z-10 mt-6 group-hover:scale-110 transition-transform duration-300">
              <img src="give-money.svg" alt="payment" className="group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h3 className="mt-4 text-xl font-bold group-hover:text-blue-600 transition-colors duration-300">Make Payment</h3>
            <p className="text-gray-500 mt-2 group-hover:text-gray-700 transition-colors duration-300">
              Pay once, get lifetime access—no hidden fees.
            </p>
            <div className="h-1 w-16 mx-auto bg-green-200 mt-4 group-hover:bg-green-400 group-hover:w-20 transition-all duration-300" />
          </motion.div>

          {/* Card 3 */}
          <motion.div
            className="text-center relative transform transition-all duration-300 hover:scale-105 hover:bg-indigo-50 p-6 border border-gray-200 rounded-lg shadow-lg hover:shadow-2xl group cursor-pointer"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.1 }}
            whileHover={{ 
              scale: 1.05,
              y: -5
            }}
          >
            {/* Backlight Glow Effect */}
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-200/0 via-purple-200/0 to-indigo-200/0 group-hover:from-blue-200/20 group-hover:via-purple-200/20 group-hover:to-indigo-200/20 transition-all duration-300 blur-sm group-hover:blur-md opacity-0 group-hover:opacity-100 -z-10" />
            
            <span className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-green-500 text-white font-bold text-lg w-10 h-10 flex items-center justify-center rounded-full z-20 group-hover:scale-110 group-hover:bg-green-600 transition-all duration-300 shadow-lg">
              03
            </span>

            <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center z-10 mt-6 group-hover:scale-110 transition-transform duration-300">
              <img src="information.svg" alt="directory" className="group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h3 className="mt-4 text-xl font-bold group-hover:text-blue-600 transition-colors duration-300">Access H-1B Directory</h3>
            <p className="text-gray-500 mt-2 group-hover:text-gray-700 transition-colors duration-300">
              Browse verified companies with direct career links.
            </p>
            <div className="h-1 w-16 mx-auto bg-green-200 mt-4 group-hover:bg-green-400 group-hover:w-20 transition-all duration-300" />
          </motion.div>
        </div>
      </div>

      {/* Benefits Grid Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-bold text-3xl lg:text-4xl mb-4">
              Why users love this
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get the competitive edge you need in the H-1B visa application process
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div 
                key={benefit.title}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="w-14 h-14 bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl flex items-center justify-center text-blue-600 mb-4">
                  {benefit.icon}
                </div>
                
                <h3 className="font-semibold text-lg mb-3 text-gray-900">
                  {benefit.title}
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonial" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <p className="font-bold text-center text-3xl lg:text-4xl mb-4 text-black">Testimonials</p>

          <motion.h2
            variants={slideUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0}
            className="text-lg text-gray-600 text-center max-w-2xl mx-auto"
          >
            We&apos;ve earned trust through reviews from real users.
          </motion.h2>

          {/* Mobile view - stacked cards */}
          <div className="lg:hidden space-y-8 mt-10">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                variants={slideUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                custom={idx + 1}
                className={`${cardClass} w-full max-w-md mx-auto`}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              >
                <div className={glow} />
                <div className={`${innerCard} p-6 bg-white`}>
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4">{testimonial.text}</p>
                  <div className="flex items-center gap-3">
                    <img src={testimonial.image} alt={testimonial.name} className="w-10 h-10 rounded-full" />
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-gray-500">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Desktop view - carousel */}
          <div className="hidden lg:block mt-14">
            <div className="relative max-w-6xl mx-auto">
              <div className="overflow-hidden">
                <motion.div
                  className="flex"
                  animate={{ x: `-${currentTestimonial * 33.333}%` }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  {extendedTestimonials.map((testimonial, idx) => (
                    <div key={idx} className="w-1/3 flex-shrink-0 px-4">
                      <div className={`${cardClass} group`}>
                        <div className={glow} />
                        <div className={`${innerCard} p-6 h-full bg-white`}>
                          <div className="flex gap-1 mb-4">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                          <p className="text-gray-700 mb-4">{testimonial.text}</p>
                          <div className="flex items-center gap-3 mt-auto">
                            <img src={testimonial.image} alt={testimonial.name} className="w-10 h-10 rounded-full" />
                            <div>
                              <div className="font-semibold">{testimonial.name}</div>
                              <div className="text-sm text-gray-500">{testimonial.role}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Navigation buttons */}
              <button
                onClick={prevTestimonial}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextTestimonial}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Indicators */}
              <div className="flex justify-center mt-8 space-x-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setCurrentTestimonial(idx);
                      setVisibleIndex(idx);
                      setIsAutoPlaying(false);
                    }}
                    className={`w-2 h-2 rounded-full transition-all ${
                      visibleIndex === idx ? "bg-blue-700 w-6" : "bg-gray-300"
                    }`}
                    aria-label={`Go to testimonial ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center h-32">
          <button 
            onClick={handleDashboardClick}
            className="bg-indigo-600 text-white py-3 px-6 rounded-md shadow-md hover:bg-indigo-700 transition duration-300 font-medium"
          >
            User Dashboard
          </button>
        </div>
      </section>
    </div>
  );
};

export default SignupPage;

function setMobileOpen(arg0: boolean) {
  throw new Error('Function not implemented.');
}
