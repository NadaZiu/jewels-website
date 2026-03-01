import intro from './assets/intro.png'
import ring from './assets/ring.png'
import chain from './assets/chain.png'
import bracelet from './assets/bracelet.png'
import earing from './assets/earing.png'
import leaf from './assets/leaf.png'
import set from './assets/set.png'
import brace from './assets/brace.png'
import { FiAward, FiTruck, FiShield, FiHeadphones, FiInstagram, FiFacebook, FiTwitter } from "react-icons/fi";

export default function Home() {
    const img = [chain, ring, bracelet];
    const accs = [leaf, earing, set, brace, chain];
    const prices = ["$100", "$200", "$500", "$150", "$200"];
    const productNames = ["Leaf Stud Earring","Earring","Jewelry Set","Delicate Diamond Ring", "Chain"];

    function AddToCart(product) {
        const existedCart = JSON.parse(localStorage.getItem("cart")) || []
        const updatedCart = [...existedCart, product];
        localStorage.setItem("cart", JSON.stringify(updatedCart))
    }

    return (
        <div className="bg-white">

            <section className="bg-gradient-to-r from-[#D8C4B5] to-[#F2E7E1] relative flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:ml-10 px-8 py-20 flex flex-col gap-6 justify-center z-10">
                    <h1 className="text-2xl md:text-4xl font-luxury font-semibold leading-snug text-[#3E2522]">Where Elegance Meets Timeless Craftsmanship</h1>
                    <p className="text-[#7A5C4D] text-sm md:text-base font-clean">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                    <button className="mt-4 px-6 py-3 bg-[#3E2522] text-[#FDF6EC] font-medium hover:bg-[#B08968] transition-all duration-300 rounded-md shadow-md hover:shadow-lg w-max">Know More</button>
                </div>
                <div className="md:w-2/5 relative -ml-16 flex justify-end z-0">
                    <img src={intro} alt="Hero" className="w-[95%] md:w-[90%] h-auto object-cover rounded-lg" />
                </div>
            </section>
          <section className="px-8 py-16 text-center">
                <span className="text-sm md:text-base text-gray-500 underline underline-offset-4 uppercase">Our Collection</span>
                <h2 className="text-3xl md:text-4xl font-luxury font-semibold mt-2 mb-8">Gorgeous Collections</h2>

                <div className="flex justify-center gap-10 flex-wrap">
                    {["Chain", "Ring", "Bracelets"].map((name, index) => (
                        <div key={index} className="flex flex-col items-center gap-2">
                            <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-gray-200 overflow-hidden">
                                <img src={img[index]} alt={name} className="w-full h-full object-cover" />
                            </div>
                            <span className="text-base md:text-lg text-gray-700 font-medium">{name}</span>
                        </div>
                    ))}
                </div>

                <button className="mt-8 px-6 py-2 border border-gray-400 font-medium hover:bg-gray-200 transition rounded-md">
                    View All
                </button>
            </section>

      
            <section className="px-9 py-10 bg-[#F9F5F1]">
                <h1 className="text-center text-[#8C6F60] text-3xl md:text-4xl font-luxury font-semibold mt-2 mb-8">Best Seller Product This Week</h1>
                <div className="flex gap-4 overflow-x-auto pb-4">
                    {productNames.map((item, index) => (
                        <div key={index} className="flex-shrink-0 w-56 bg-white rounded-xl shadow-md hover:shadow-lg transition duration-300 flex flex-col p-5">
                            <div className="w-full h-52 bg-gray-200 rounded-lg overflow-hidden mb-4">
                                <img src={accs[index]} alt={item} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex flex-col flex-1">
                                <span className="font-medium text-[#3E2522] mb-1">{item}</span>
                                <span className="text-[#8C6F60] text-sm mb-4">{prices[index]}</span>
                                <button 
                                    onClick={() => AddToCart({ name: item, price: prices[index], img: accs[index] })}
                                    className="mt-auto w-full py-2 bg-[#3E2522] text-[#FDF6EC] font-medium rounded-md hover:bg-[#B08968] transition duration-300"
                                >
                                    Add To Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

          
            <section className="px-8 py-20 bg-[#3E2522] text-center text-[#FDF6EC]">
                <span className="uppercase text-sm tracking-widest text-[#D3A376]">Stay Updated</span>
                <h2 className="text-3xl md:text-4xl font-luxury font-semibold mt-3 mb-4">Be the First to Discover New Arrivals</h2>
                <p className="text-sm md:text-base text-[#EADDD4] max-w-xl mx-auto mb-8">Subscribe to receive exclusive updates, early access to collections, and special offers crafted just for you.</p>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-xl mx-auto">
                    <input type="email" placeholder="Enter your email address" className="w-full sm:flex-1 px-5 py-3 rounded-md text-[#3E2522] outline-none focus:ring-2 focus:ring-[#D3A376]" />
                    <button className="px-6 py-3 bg-[#D3A376] text-[#3E2522] font-medium rounded-md hover:bg-[#B08968] transition duration-300 w-full sm:w-auto">Subscribe</button>
                </div>
            </section>

         
            <section className="px-8 py-20 bg-[#F9F5F1] text-center">
                <span className="uppercase text-sm tracking-widest text-[#B08968]">Our Promise</span>
                <h2 className="text-3xl md:text-4xl font-luxury font-semibold mt-3 mb-12 text-[#3E2522]">Why Choose Us</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 max-w-6xl mx-auto">
                    <div className="flex flex-col items-center gap-4 hover:-translate-y-2 transition duration-300">
                        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#EFE6DD] text-[#B08968] text-2xl"><FiAward /></div>
                        <h3 className="font-semibold text-[#3E2522]">Certified Quality</h3>
                        <p className="text-sm text-[#8C6F60] text-center">Every piece is crafted with premium materials and certified authenticity.</p>
                    </div>
                    <div className="flex flex-col items-center gap-4 hover:-translate-y-2 transition duration-300">
                        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#EFE6DD] text-[#B08968] text-2xl"><FiTruck /></div>
                        <h3 className="font-semibold text-[#3E2522]">Free Shipping</h3>
                        <p className="text-sm text-[#8C6F60] text-center">Enjoy complimentary shipping on all orders worldwide.</p>
                    </div>
                    <div className="flex flex-col items-center gap-4 hover:-translate-y-2 transition duration-300">
                        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#EFE6DD] text-[#B08968] text-2xl"><FiShield /></div>
                        <h3 className="font-semibold text-[#3E2522]">Secure Payments</h3>
                        <p className="text-sm text-[#8C6F60] text-center">Safe and encrypted checkout for a worry-free shopping experience.</p>
                    </div>
                    <div className="flex flex-col items-center gap-4 hover:-translate-y-2 transition duration-300">
                        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#EFE6DD] text-[#B08968] text-2xl"><FiHeadphones /></div>
                        <h3 className="font-semibold text-[#3E2522]">Lifetime Support</h3>
                        <p className="text-sm text-[#8C6F60] text-center">Dedicated customer care and long-term jewelry maintenance.</p>
                    </div>
                </div>
            </section>

            <section className="bg-[#3E2522] text-[#FDF6EC] px-8 pt-14 pb-8">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="text-center md:text-left">
                        <h3 className="text-2xl font-luxury font-semibold tracking-wide">Mejuri</h3>
                        <p className="text-sm text-[#EADDD4] mt-2">Fine jewelry for everyday elegance.</p>
                    </div>
                    <div className="flex gap-8 text-sm text-[#EADDD4]">
                        <span className="hover:text-[#D3A376] cursor-pointer transition">Shop</span>
                        <span className="hover:text-[#D3A376] cursor-pointer transition">About</span>
                        <span className="hover:text-[#D3A376] cursor-pointer transition">Contact</span>
                    </div>
                    <div className="flex gap-5 text-xl text-[#EADDD4]">
                        <FiInstagram className="hover:text-[#D3A376] cursor-pointer transition" />
                        <FiFacebook className="hover:text-[#D3A376] cursor-pointer transition" />
                        <FiTwitter className="hover:text-[#D3A376] cursor-pointer transition" />
                    </div>
                </div>
                <div className="border-t border-[#8C6F60] mt-10 pt-6 text-center text-sm text-[#EADDD4]">
                    © {new Date().getFullYear()} Mejuri. All Rights Reserved.
                </div>
            </section>

        </div>
    )
}