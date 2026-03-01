import { Link } from "react-router-dom";
import { RiShoppingBagLine, RiSearch2Line } from "react-icons/ri";
import { AiOutlineUser } from "react-icons/ai";
import d from './assets/diamond.png';

export default function Nav() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white text-[#3E2522] shadow-lg">

      <Link to="/" className="flex items-center gap-2">
        <img src={d} alt="Diamond" className="w-6 h-6" />
        <h1 className="font-luxury tracking-[6px] font-semibold text-xl">
          Mejuri
        </h1>
      </Link>

      <div className="flex gap-8 font-medium tracking-wide mx-auto">
        <Link to="/" className="hover:text-[#D3A376] transition-colors duration-300">Home</Link>
        <Link to="/products" className="hover:text-[#D3A376] transition-colors duration-300">Shop</Link>
        <Link to="/blog" className="hover:text-[#D3A376] transition-colors duration-300">Blog</Link>
      </div>
   
      <div className="flex gap-4 text-2xl">
      
        <Link to="/account" className="hover:text-[#D3A376] transition-colors duration-300"><AiOutlineUser /></Link>
        <Link to="/cart" className="hover:text-[#D3A376] transition-colors duration-300"><RiShoppingBagLine /></Link>
      </div>

    </nav>
  );
}