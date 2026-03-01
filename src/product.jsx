import { useState } from 'react'
import accs from './accs'
import { RiSearch2Line } from 'react-icons/ri'
export default function Product() {
  const[searchTerm, setSearchTerm ] = useState("")
  
  const products = [
    { name: "Leaf Stud Earring", price: "$100", img: accs[5]},
    { name: "Earring", price: "$200", img: accs[4] },
    { name: "Jewelry Set", price: "$500", img: accs[6] },
    { name: "Delicate Rings", price: "$100", img: accs[0] },
    { name: "Chain", price: "$100", img: accs[1]},
    { name: "Cute Bracelet", price: "$50", img: accs[2] },
  ]
  const handleSearch = (e) =>{
    setSearchTerm(e.target.value.toLowerCase())
  }
  const filteredResult = products.filter((product) =>
  product.name.toLowerCase().includes(searchTerm)
)
  function addToCart(item){
    const existedCart = JSON.parse(localStorage.getItem("cart")) || []
    const updatedCart = [...existedCart, item]
    localStorage.setItem("cart", JSON.stringify(updatedCart))
  }
  return (
    <section className="px-8 py-5 bg-[#F9F5F1]">
     <div className="flex justify-center items-center py-5">
        <div className="relative w-96">
          <input onChange={handleSearch} type="text" placeholder="Search..." className="w-full pl-10 pr-4 py-2 rounded-full bg-[#F9F5F1] text-sm text-[#3E2522] border border-[#8C6F60] focus:border-[#D3A376] focus:outline-none transition-all duration-300"/>
          <RiSearch2Line className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8C6F60]" />
        </div>
    </div>
      <h1 className="text-center text-3xl md:text-4xl font-luxury font-semibold text-[#3E2522] mb-12">Shop Our Collection</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
       {filteredResult.map((item, index) => (
          <div key={index} className="flex flex-col bg-white rounded-xl shadow-md hover:shadow-lg transition duration-300 p-5">
            <div className="w-full h-52 bg-gray-200 rounded-lg overflow-hidden mb-4 group">
              <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="flex flex-col flex-1">
              <span className="font-medium text-[#3E2522] mb-1">{item.name}</span>
              <span className="text-[#8C6F60] text-sm mb-4">{item.price}</span>
              <button onClick={()=>addToCart(item)} className="mt-auto w-full py-2 bg-[#3E2522] text-[#FDF6EC] font-medium rounded-md hover:bg-[#B08968] transition duration-300">Add To Cart</button>
            </div>
          </div>
        ))}
      </div>


    </section>
  );
}