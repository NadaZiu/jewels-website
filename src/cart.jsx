import { useEffect, useState } from "react";
import { BiTrash } from "react-icons/bi";

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || []
    console.log("CART DATA:", savedCart)
    setCart(savedCart)
  }, [])

  function removeItem(deletedItem){
    const updatedCart = cart.filter((_, index)=> index !== deletedItem)
    setCart(updatedCart)
    localStorage.setItem("cart", JSON.stringify(updatedCart))
  }

  return (
    <div className="px-8 py-16">
      <h1 className="text-3xl font-semibold mb-8">Your Cart</h1>
      {cart.length === 0 && <p>Your cart is empty.</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {cart.map((item, index) => (
          <div key={index} className="p-4 bg-white rounded shadow flex flex-col">
            <img src={item.img} className="h-48 object-cover mb-4 rounded" />
            <span className="font-medium">{item.name}</span>
            <span className="text-sm text-gray-500">{item.price}</span>
          <BiTrash onClick={()=>removeItem(index)} className="size-8 cursor-pointer py-1 text-[#D3A376]"/>
          </div>
        ))}
      </div>
    </div>
  )
}