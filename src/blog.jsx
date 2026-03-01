import trend from './assets/trend.png'
import sol from './assets/sol.png'
import set from './assets/set.png'
export default function Blog(){
    return(
      <section className="px-8 py-16 bg-[#FFF8F2]">
  <h2 className="text-3xl md:text-4xl font-luxury font-semibold text-[#3E2522] text-center mb-12">Our Blog</h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">

    <div className="flex flex-col bg-white rounded-xl shadow-md hover:shadow-lg transition duration-300 p-5">
      <div className="w-full h-52 overflow-hidden rounded-lg mb-4">
        <img src={trend} alt="Jewelry Care Tips" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"/>
      </div>
      <span className="text-[#B08968] text-sm uppercase mb-2">Tips & Tricks</span>
      <h3 className="text-lg font-semibold text-[#3E2522] mb-2">5 Essential Jewelry Care Tips Every Woman Should Know</h3>
      <p className="text-[#8C6F60] text-sm mb-2">
        Learn how to keep your favorite pieces shining and lasting for years with simple daily care routines. Avoid moisture, clean regularly, and store properly to protect your fine jewelry.
      </p>
      <p className="text-[#8C6F60] text-sm">
        From rings to necklaces, these tips will help you maintain the brilliance of your collection effortlessly.
      </p>
    </div>

    <div className="flex flex-col bg-white rounded-xl shadow-md hover:shadow-lg transition duration-300 p-5">
      <div className="w-full h-52 overflow-hidden rounded-lg mb-4">
        <img src={sol} alt="Jewelry Trends 2026" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"/>
      </div>
      <span className="text-[#B08968] text-sm uppercase mb-2">Trends</span>
      <h3 className="text-lg font-semibold text-[#3E2522] mb-2">Top Jewelry Trends to Watch in 2026</h3>
      <p className="text-[#8C6F60] text-sm mb-2">
        Discover which styles, metals, and gemstones are taking center stage this year in fine jewelry. Minimalist chains, layering rings, and delicate earrings are trending.
      </p>
      <p className="text-[#8C6F60] text-sm">
        Stay ahead with timeless pieces that combine elegance with modern design.
      </p>
    </div>

    <div className="flex flex-col bg-white rounded-xl shadow-md hover:shadow-lg transition duration-300 p-5">
      <div className="w-full h-52 overflow-hidden rounded-lg mb-4">
        <img src={set} alt="Jewelry Gift Guide" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"/>
      </div>
      <span className="text-[#B08968] text-sm uppercase mb-2">Gift Guide</span>
      <h3 className="text-lg font-semibold text-[#3E2522] mb-2">The Ultimate Jewelry Gift Guide for Every Occasion</h3>
      <p className="text-[#8C6F60] text-sm mb-2">
        Make every celebration unforgettable with carefully selected fine jewelry pieces for loved ones. Explore rings, earrings, and bracelets perfect for anniversaries, birthdays, or special milestones.
      </p>
      <p className="text-[#8C6F60] text-sm">
        Choosing the right piece has never been easier with our luxury guide.
      </p>
    </div>

  </div>
</section>
    )
}